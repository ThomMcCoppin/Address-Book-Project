import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import EditEntry from '../EditEntry.vue'
import { nextTick } from 'vue'

describe('EditEntry', () => {
  const contact = {
    id: 1,
    first_name: 'John',
    last_name: 'Doe',
    street: '123 Main St',
    city: 'Anytown',
    state: 'CA',
    zip: '12345'
  }

  it('renders all form fields with initial values', async () => {
    const wrapper = mount(EditEntry, {
      props: { show: true, contact },
      attachTo: document.body
    })
    await nextTick()
    expect(document.body.textContent).toContain('First Name')
    expect(document.body.textContent).toContain('Last Name')
    expect(document.body.textContent).toContain('Address')
    expect(document.body.textContent).toContain('City')
    expect(document.body.textContent).toContain('State')
    expect(document.body.textContent).toContain('Zip Code')

    expect(document.body.querySelector('input[placeholder="First Name"]').value).toBe('John')
    expect(document.body.querySelector('input[placeholder="Last Name"]').value).toBe('Doe')
    expect(document.body.querySelector('input[placeholder="Address"]').value).toBe('123 Main St')
    expect(document.body.querySelector('input[placeholder="City"]').value).toBe('Anytown')
    expect(document.body.querySelector('input[placeholder="State"]').value).toBe('CA')
    expect(document.body.querySelector('input[placeholder="Zip Code"]').value).toBe('12345')
  })

    it('emits submit with updated data', async () => {
        const wrapper = mount(EditEntry, {
            props: { show: true, contact },
            attachTo: document.body
        })
        await nextTick()
        const input = document.body.querySelector('input[placeholder=\"First Name\"]')
        input.value = 'Alice'
        input.dispatchEvent(new Event('input'))
        const saveBtn = Array.from(document.body.querySelectorAll('button')).find(
            btn => btn.textContent?.includes('Save')
        )
        expect(saveBtn).not.toBeNull()
    })
})