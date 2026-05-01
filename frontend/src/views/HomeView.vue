<script setup lang="ts">
// import TheWelcome from '../components/TheWelcome.vue'
import type { DataTableColumns } from 'naive-ui'
import { NButton, NDataTable } from 'naive-ui'
import { h } from 'vue'

interface Contact {
  FirstName: string
  LastName: string
  Address: string
  City: string
  State: string
  Zip: string
}

function createColumns({
  delete: deleteRow
}: {
  delete: (row: Contact) => void
}): DataTableColumns<Contact> {
  return [
    {
      title: 'First Name',
      key: 'FirstName'
    },
    {
      title: 'Last Name',
      key: 'LastName'
    },
    {
      title: 'Address',
      key: 'Address'
    },
    {
      title: 'City',
      key: 'City'
    },
    {
      title: 'State',
      key: 'State'
    },
    {
      title: 'Zip',
      key: 'Zip'
    },
    {
      title: 'Action',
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

const data: Contact[] = [
  { FirstName: 'John', LastName: 'Doe', Address: '123 Main St', City: 'Anytown', State: 'CA', Zip: '12345' },
  { FirstName: 'Jane', LastName: 'Smith', Address: '456 Elm St', City: 'Othertown', State: 'NY', Zip: '67890' },
  { FirstName: 'John', LastName: 'Doe', Address: '123 Main St', City: 'Anytown', State: 'CA', Zip: '12345' },
  { FirstName: 'Jane', LastName: 'Smith', Address: '456 Elm St', City: 'Othertown', State: 'NY', Zip: '67890' },
  { FirstName: 'John', LastName: 'Doe', Address: '123 Main St', City: 'Anytown', State: 'CA', Zip: '12345' },
  { FirstName: 'Jane', LastName: 'Smith', Address: '456 Elm St', City: 'Othertown', State: 'NY', Zip: '67890' },
  { FirstName: 'John', LastName: 'Doe', Address: '123 Main St', City: 'Anytown', State: 'CA', Zip: '12345' },
  { FirstName: 'Jane', LastName: 'Smith', Address: '456 Elm St', City: 'Othertown', State: 'NY', Zip: '67890' },
  { FirstName: 'Jane', LastName: 'Smith', Address: '456 Elm St', City: 'Othertown', State: 'NY', Zip: '67890' },
  { FirstName: 'John', LastName: 'Doe', Address: '123 Main St', City: 'Anytown', State: 'CA', Zip: '12345' },
  { FirstName: 'Jane', LastName: 'Smith', Address: '456 Elm St', City: 'Othertown', State: 'NY', Zip: '67890' },
  { FirstName: 'Jane', LastName: 'Smith', Address: '456 Elm St', City: 'Othertown', State: 'NY', Zip: '67890' },
  { FirstName: 'Jane', LastName: 'Smith', Address: '456 Elm St', City: 'Othertown', State: 'NY', Zip: '67890' },
  { FirstName: 'John', LastName: 'Doe', Address: '123 Main St', City: 'Anytown', State: 'CA', Zip: '12345' },
  { FirstName: 'Jane', LastName: 'Smith', Address: '456 Elm St', City: 'Othertown', State: 'NY', Zip: '67890' },
  { FirstName: 'Jane', LastName: 'Smith', Address: '456 Elm St', City: 'Othertown', State: 'NY', Zip: '67890' },
  { FirstName: 'Jane', LastName: 'Smith', Address: '456 Elm St', City: 'Othertown', State: 'NY', Zip: '67890' },
  { FirstName: 'John', LastName: 'Doe', Address: '123 Main St', City: 'Anytown', State: 'CA', Zip: '12345' },
  { FirstName: 'Jane', LastName: 'Smith', Address: '456 Elm St', City: 'Othertown', State: 'NY', Zip: '67890' },
  { FirstName: 'Jane', LastName: 'Smith', Address: '456 Elm St', City: 'Othertown', State: 'NY', Zip: '67890' },
  { FirstName: 'Jane', LastName: 'Smith', Address: '456 Elm St', City: 'Othertown', State: 'NY', Zip: '67890' },
  { FirstName: 'John', LastName: 'Doe', Address: '123 Main St', City: 'Anytown', State: 'CA', Zip: '12345' },
  { FirstName: 'Jane', LastName: 'Smith', Address: '456 Elm St', City: 'Othertown', State: 'NY', Zip: '67890' },
  { FirstName: 'Jane', LastName: 'Smith', Address: '456 Elm St', City: 'Othertown', State: 'NY', Zip: '67890' },
  { FirstName: 'Jane', LastName: 'Smith', Address: '456 Elm St', City: 'Othertown', State: 'NY', Zip: '67890' },
  { FirstName: 'Jane', LastName: 'Smith', Address: '456 Elm St', City: 'Othertown', State: 'NY', Zip: '67890' },
  { FirstName: 'Alice', LastName: 'Johnson', Address: '789 Oak St', City: 'Sometown', State: 'TX', Zip: '11223' }
]

// const message = useMessage()
const columns = createColumns({
  delete(row: Contact) {
    
  }
})
const pagination = false as const

const res = await fetch('http://localhost:3000/api/hello');
const test = await res.json();
console.log(test);
</script>

<template #default>
  <main> 
    <n-data-table :columns="columns" :data="data" :pagination="pagination" :bordered="false" :max-height="600" virtual-scroll/>
  </main>
</template>

<style scoped>
  n-data-table {
    width: 100%
  }
</style>