<script setup lang="ts">
import { ref, watch } from 'vue'
import { NModal, NForm, NFormItem, NInput, NButton } from 'naive-ui'

interface FieldDef {
    name: string
    label: string
    type?: string
}

const props = defineProps<{
    show: boolean
    fields: FieldDef[]
}>()

const emit = defineEmits(['update:show', 'submit'])

const form = ref<Record<string, string>>({})

// Reset form when modal opens
watch(() => props.show, (val) => {
    if (val) {
        form.value = Object.fromEntries(props.fields.map(f => [f.name, '']))
    }
})

function closeModal() {
    emit('update:show', false)
}
const submitForm = () => {
    emit('submit', { ...form.value })
    closeModal()
}
</script>

<template>
    <n-modal :show="props.show" @update:show="emit('update:show', $event)" preset="dialog" title="Add New Entry" style="width: 400px;">
        <n-form :model="form" label-placement="top">
            <n-form-item v-for="field in props.fields" :key="field.name" :label="field.label">
                <n-input v-model:value="form[field.name]" :placeholder="field.label" :type="field.type || 'text'" />
            </n-form-item>
            <n-form-item>
                <n-button type="primary" @click="submitForm">Submit</n-button>
                <n-button @click="closeModal" style="margin-left: 8px;">Cancel</n-button>
            </n-form-item>
        </n-form>
    </n-modal>
</template>