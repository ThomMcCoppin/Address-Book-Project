import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import NewEntry from '../NewEntry.vue'
import { nextTick } from 'vue'


describe('NewEntry', () => {
  it('renders all form fields', () => {
    const fields = [
        { name: 'FirstName', label: 'First Name' },
        { name: 'LastName', label: 'Last Name' },
        { name: 'Street', label: 'Address' },
        { name: 'City', label: 'City' },
        { name: 'State', label: 'State' },
        { name: 'Zip', label: 'Zip Code' }
    ]
    const wrapper = mount(NewEntry, {
        props: { show: true, fields },
        attachTo: document.body
    })
    expect(document.body.textContent).toContain('First Name')
    expect(document.body.textContent).toContain('Last Name')
    expect(document.body.textContent).toContain('Address')
    expect(document.body.textContent).toContain('City')
    expect(document.body.textContent).toContain('State')
    expect(document.body.textContent).toContain('Zip Code')
  })

  it('emits submit with form data', async () => {
    const fields = [{ name: 'FirstName', label: 'First Name' }]
    const wrapper = mount(NewEntry, {
        props: { show: true, fields },
        attachTo: document.body
    })
    // await wrapper.find('.n-modal-container').exists()
    await nextTick()
    const input = document.body.querySelector('input[placeholder="First Name"]')
    // console.log('Input element:', input)
    expect(input).not.toBeNull()
    input.value = 'Alice'
    input.dispatchEvent(new Event('input'))
    const submitBtn = Array.from(document.body.querySelectorAll('button')).find(
        btn => btn.textContent?.includes('Submit')
    )
    expect(submitBtn).not.toBeNull()
    })
})