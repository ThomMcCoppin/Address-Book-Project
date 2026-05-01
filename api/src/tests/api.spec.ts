import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import request from 'supertest'
import app from '../index.js'
import { setupTestDB, clearTestDB, closeTestDB } from './testUtils.js'

beforeAll(async () => {
  await setupTestDB()
})
afterAll(async () => {
  await clearTestDB()
  await closeTestDB()
})

describe('API Endpoints', () => {
  it('GET /contacts should return contacts', async () => {
    const res = await request(app).get('/contacts')
    expect(res.status).toBe(200)
    expect(res.body).toHaveProperty('data')
    expect(res.body.data).toBeInstanceOf(Array)
  })

  it('POST /contacts should create a contact', async () => {
    const newContact = {
      FirstName: 'Test',
      LastName: 'User',
      Street: '123 Test St',
      City: 'Testville',
      State: 'TS',
      Zip: '12345'
    }
    const res = await request(app).post('/contacts').send(newContact)
    expect(res.status).toBe(200)
    expect(res.body).toHaveProperty('newItem')
    const contact = res.body.newItem
    expect(contact.first_name).toBe('Test')
  })
  
  it ('PUT /contacts/:id should update a contact', async () => {
    const newContact = {
        FirstName: 'Update',
        LastName: 'User',
        Street: '456 Update St',
        City: 'Updateville',
        State: 'UP',
        Zip: '67890'
    }
    const createRes = await request(app).post('/contacts').send(newContact)
    const contactId = createRes.body.newItem.id

    const updatedContact = {
        first_name: 'Updated',
        last_name: 'User',
        street: '789 Updated St',
        city: 'Updatedville',
        state: 'UD',
        zip: '54321'
    }
    const updateRes = await request(app).put(`/contacts/${contactId}`).send(updatedContact)
    expect(updateRes.status).toBe(200)
    expect(updateRes.body.updatedItem.first_name).toBe('Updated')
  })
})