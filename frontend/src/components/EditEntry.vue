<script setup lang="ts">
import { ref, watch } from 'vue'
import { NModal, NForm, NFormItem, NInput, NButton } from 'naive-ui'

const props = defineProps<{
  show: boolean
  contact: Record<string, any> | null
}>()

const emit = defineEmits(['update:show', 'submit'])

const localContact = ref({ ...props.contact })

watch(
  () => props.contact,
  (newVal) => {
    localContact.value = { ...newVal }
  },
  { immediate: true }
)

function closeModal() {
  emit('update:show', false)
}
const submitForm = () => {
    console.log('Submitting form')
    emit('submit', { ...localContact.value })
    // closeModal()
}
</script>

<template>
  <n-modal :show="props.show" @update:show="emit('update:show', $event)" preset="dialog" title="Edit Entry" style="width: 400px;">
    <n-form :model="localContact" label-placement="top">
      <n-form-item label="First Name">
        <n-input v-model:value="localContact.first_name" placeholder="First Name" />
      </n-form-item>
        <n-form-item label="Last Name">
            <n-input v-model:value="localContact.last_name" placeholder="Last Name" />
        </n-form-item>
        <n-form-item label="Address">
            <n-input v-model:value="localContact.street" placeholder="Address" />
        </n-form-item>
        <n-form-item label="City">
            <n-input v-model:value="localContact.city" placeholder="City" />
        </n-form-item>
        <n-form-item label="State">
            <n-input v-model:value="localContact.state" placeholder="State" />
        </n-form-item>
        <n-form-item label="Zip Code">
            <n-input v-model:value="localContact.zip" placeholder="Zip Code" />
        </n-form-item>
    </n-form>
    <n-form-item>
      <n-button type="primary" @click="submitForm">Save</n-button>
      <n-button @click="closeModal" style="margin-left: 8px;">Cancel</n-button>
    </n-form-item>
  </n-modal>
</template>