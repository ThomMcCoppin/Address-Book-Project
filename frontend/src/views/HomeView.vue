<script setup lang="ts">
import { ref, onMounted, h } from 'vue'
import type { DataTableColumns } from 'naive-ui'
import { NButton, NDataTable, NFlex, NModal, NForm, NFormItem, NInput } from 'naive-ui'
import NewEntry from '../components/NewEntry.vue';

interface Contact {
  id?: number
  FirstName: string
  LastName: string
  Address: string
  City: string
  State: string
  Zip: string
}

const data = ref<Contact[]>([])
const showModal = ref(false)
const fields = [
  { name: 'FirstName', label: 'First Name' },
  { name: 'LastName', label: 'Last Name' },
  { name: 'Address', label: 'Address' },
  { name: 'City', label: 'City' },
  { name: 'State', label: 'State' },
  { name: 'Zip', label: 'Zip Code' }
]
const columns = createColumns({
  delete(row: Contact) {
    deleteRow(row)
  }
})

function createColumns({
  delete: deleteRow
}: {
  delete: (row: Contact) => void
}): DataTableColumns<Contact> {
  return [
    {
      title: 'First Name',
      key: 'first_name'
    },
    {
      title: 'Last Name',
      key: 'last_name'
    },
    {
      title: 'Address',
      key: 'street'
    },
    {
      title: 'City',
      key: 'city'
    },
    {
      title: 'State',
      key: 'state'
    },
    {
      title: 'Zip',
      key: 'zip'
    },
    {
      title: 'Actions',
      key: 'actions',
      render(row) {
        return h(
          NButton,
          {
            strong: true,
            error: true,
            size: 'small',
            onClick: () => deleteRow(row)
          },
          { default: () => 'Delete' }
        )
      }
    }
  ]
}

function openModal() {
  showModal.value = true
}
function closeModal() {
  showModal.value = false
}

async function loadData() {
  try {
    const res = await fetch('http://localhost:3000/contacts')
    const result = await res.json()
    if (res.ok && result.data) {
      data.value = result.data
    } else {
      console.error('API error:', result)
    }
  } catch (err) {
    console.error('Fetch error:', err)
  }
}

async function submitForm(newEntryData: Record<string, string>) {
  try {
    const response = await fetch('http://localhost:3000/contacts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(newEntryData)
    });
    const resp = await response.json();
    console.log('Response:', resp);
    if (response.ok && resp.newItem) {
      data.value.push(resp.newItem)
    } else {
      console.error('API error:', resp);
    }
  } catch (error) {
    console.error('Error submitting form:', error);
  }
  closeModal();
}

async function deleteRow(row: Contact) {
  try {
    const response = await fetch(`http://localhost:3000/contacts/${row.id}`, {
      method: 'DELETE'
    });
    if (response.ok) {
      data.value = data.value.filter(contact => contact.id !== row.id)
    } else {
      const resp = await response.json();
      console.error('API error:', resp);
    }
  } catch (error) {
    console.error('Error deleting contact:', error);
  }
}

onMounted(() => {
  loadData()
})
</script>

<template #default>
  <main>
    <n-flex justify="space-between" align="center">
      <h1 style="margin-bottom: auto;">Address Book</h1>
      <n-button type="primary" @click="openModal" style="margin-bottom: 16px;">New Entry</n-button>
      <new-entry :show="showModal" @update:show="showModal = $event" @submit="submitForm" :fields="fields" />
    </n-flex>
    <n-data-table :columns="columns" :data="data" :pagination="false" :bordered="false" :max-height="600" virtual-scroll/>
  </main>
</template>

<style scoped>
  n-data-table {
    width: 100%
  }
</style>