import { makeConsumer, makeProducer } from '@test/factories';
import { TERMS_VERSION } from '../src/modules/users/domain/terms.js';
import { Role } from '../src/modules/users/domain/role.js';
import { forgeToken, loginAs, seedUser } from './utils/auth.js';
import { createTestApp, type TestApp } from './utils/test-app.js';

describe('Aceite dos termos de uso (e2e)', () => {
  let t: TestApp;
  const terms = '/api/v1/users/me/terms';
  const consumer = '/api/v1/users/consumers';
  const producer = '/api/v1/users/producers';
  const bookings = '/api/v1/bookings/mine';
  const me = '/api/v1/auth/me';

  beforeAll(async () => {
    t = await createTestApp();
  });
  beforeEach(async () => {
    await t.clearDatabase();
  });
  afterAll(async () => {
    await t?.close();
  });

  it('recusa cadastros sem aceite vigente e não cria contas', async () => {
    const { versaoTermos: _version, ...withoutTerms } = makeConsumer();
    await t.request().post(consumer).send(withoutTerms).expect(400);
    await t
      .request()
      .post(producer)
      .send(makeProducer({ versaoTermos: 'antiga' }))
      .expect(400);
    await t
      .request()
      .post(producer)
      .send(makeProducer({ dataNascimento: '2020-01-01' }))
      .expect(400);
    expect(await t.connection.collection('users').countDocuments()).toBe(0);
  });

  it('registra a versão e o horário junto com a criação de cada conta', async () => {
    const startedAt = Date.now();
    await t.request().post(consumer).send(makeConsumer()).expect(201);
    await t.request().post(producer).send(makeProducer()).expect(201);
    const users = await t.connection.collection('users').find().toArray();
    expect(users).toHaveLength(2);
    for (const user of users) {
      expect(user.aceitesTermos).toEqual([
        { versao: TERMS_VERSION, aceitoEm: expect.any(Date) },
      ]);
      expect(user.aceitesTermos[0].aceitoEm.getTime()).toBeGreaterThanOrEqual(
        startedAt,
      );
    }
  });

  it('bloqueia versão anterior até o novo aceite e registra uma vez mesmo em paralelo', async () => {
    const { user } = await seedUser(t, Role.CONSUMIDOR);
    const old = { versao: 'anterior', aceitoEm: new Date('2026-01-01') };
    const users = t.connection.collection('users');
    await users.updateOne(
      { _id: user._id },
      { $set: { aceitesTermos: [old] } },
    );
    const authorization =
      'Bearer ' +
      forgeToken({ sub: user.id as string, perfil: Role.CONSUMIDOR });
    await t
      .request()
      .get(bookings)
      .set('Authorization', authorization)
      .expect(403);
    const before = await t
      .request()
      .get(me)
      .set('Authorization', authorization)
      .expect(200);
    expect(before.body.termosAceitos).toBe(false);
    await t
      .request()
      .put(terms)
      .set('Authorization', authorization)
      .send({ versaoTermos: old.versao })
      .expect(400);
    expect((await users.findOne({ _id: user._id }))?.aceitesTermos).toEqual([
      old,
    ]);
    await Promise.all(
      [1, 2].map(() =>
        t
          .request()
          .put(terms)
          .set('Authorization', authorization)
          .send({ versaoTermos: TERMS_VERSION })
          .expect(204),
      ),
    );
    await t
      .request()
      .get(bookings)
      .set('Authorization', authorization)
      .expect(200);
    const after = await t
      .request()
      .get(me)
      .set('Authorization', authorization)
      .expect(200);
    expect(after.body.termosAceitos).toBe(true);
    expect((await users.findOne({ _id: user._id }))?.aceitesTermos).toEqual([
      old,
      { versao: TERMS_VERSION, aceitoEm: expect.any(Date) },
    ]);
  });

  it('exige autenticação e exclui administradores do aceite obrigatório', async () => {
    await t
      .request()
      .put(terms)
      .send({ versaoTermos: TERMS_VERSION })
      .expect(401);
    const authorization = 'Bearer ' + (await loginAs(t, Role.ADMINISTRADOR));
    await t.request().get(me).set('Authorization', authorization).expect(200);
    await t
      .request()
      .put(terms)
      .set('Authorization', authorization)
      .send({ versaoTermos: TERMS_VERSION })
      .expect(403);
  });
});
