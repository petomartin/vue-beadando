<script setup>
const props = defineProps({
  modelValue: [String, Number],
  label: String,
  type: { type: String, default: "text" },
  rows: Number,
  min: Number,
});
const emit = defineEmits(["update:modelValue"]);
</script>

<template>
  <div class="mb-5 w-full">
    <label class="block mb-2 text-sm font-medium text-gray-900">{{
      label
    }}</label>
    <component
      :is="type === 'textarea' ? 'textarea' : 'input'"
      :type="type"
      :rows="rows"
      v-bind="type === 'number' ? { min } : {}"
      :class="
        type === 'textarea'
          ? 'block p-2.5 w-full text-sm text-gray-900 bg-white rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 placeholder-gray-400 resize-none font-sans'
          : 'shadow-xs bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 font-sans'
      "
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
    />
  </div>
</template>
