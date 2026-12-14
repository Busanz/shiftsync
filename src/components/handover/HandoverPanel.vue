<script setup lang="ts">
import { computed, ref } from 'vue'
import { Check, ClipboardCheck } from '@lucide/vue'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Textarea } from '@/components/ui/textarea'
import { useTechnicians } from '@/composables/useTechnicians'

const MAX_NOTE_LENGTH = 2000

const emit = defineEmits<{
  acknowledge: [payload: { note: string; incoming: string }]
}>()

const { technicians, selectedTechnician } = useTechnicians()

const note = ref('')
const hasRead = ref(false)
const incomingName = ref<string>()

const incoming = computed(
  () => technicians.value.find((tech) => tech.name === incomingName.value) ?? technicians.value[0],
)

const canAcknowledge = computed(() => hasRead.value && !!incoming.value)

const onAcknowledge = () => {
  if (!canAcknowledge.value || !incoming.value) return
  emit('acknowledge', { note: note.value, incoming: incoming.value.name })
}
</script>

<template>
  <aside class="space-y-10">
    <section class="space-y-4">
      <h1 class="text-md font-light">Handover note</h1>

      <Textarea
        v-model="note"
        :maxlength="MAX_NOTE_LENGTH"
        placeholder="Write the important note for next shift..."
        class="min-h-52 resize-y bg-sidebar p-6 text-base font-light leading-relaxed border-[0.5px] border-border"
      />

      <div class="flex items-center justify-between text-sm text-muted-foreground">
        <div v-if="selectedTechnician" class="flex items-center gap-3">
          <Avatar class="size-8 border border-primary/40">
            <AvatarFallback class="bg-primary/20 text-xs text-primary">
              {{ selectedTechnician.initials }}
            </AvatarFallback>
          </Avatar>
          <span class="font-extralight">{{ selectedTechnician.name }}</span>
        </div>

        <span class="ml-auto font-extralight">
          {{ note.length }} / {{ MAX_NOTE_LENGTH.toLocaleString() }}
        </span>
      </div>
    </section>

    <Separator />

    <section class="space-y-6">
      <div class="space-y-2">
        <h2 class="text-md font-light">Incoming technician</h2>
        <p class="text-sm font-extralight text-muted-foreground">
          Confirm receipt of the shift summary and outgoing note.
        </p>
      </div>

      <div class="space-y-2">
        <Label for="incoming-technician" class="font-extralight text-muted-foreground">
          Taking over the shift
        </Label>

        <Select :model-value="incoming?.name" @update:model-value="incomingName = String($event)">
          <SelectTrigger
            id="incoming-technician"
            class="h-22 w-full bg-sidebar border-[0.5px] border-border"
          >
            <div v-if="incoming" class="flex items-center gap-3">
              <Avatar class="size-8 border border-primary/40">
                <AvatarFallback class="bg-primary/20 text-xs text-primary font-light">
                  {{ incoming.initials }}
                </AvatarFallback>
              </Avatar>
              <span class="text-base font-light">{{ incoming.name }}</span>
            </div>
          </SelectTrigger>

          <SelectContent>
            <SelectItem
              v-for="tech in technicians"
              :key="tech.name"
              :value="tech.name"
              class="bg-sidebar mb-1 group"
            >
              <div class="flex items-center gap-3">
                <Avatar class="size-7">
                  <AvatarFallback class="bg-primary/20 text-[10px] text-primary">
                    {{ tech.initials }}
                  </AvatarFallback>
                </Avatar>
                <div class="flex flex-col">
                  <span class="text-sm font-light leading-tight">{{ tech.name }}</span>
                  <span
                    class="text-xs font-extralight text-muted-foreground group-data-highlighted:text-amber-50/50"
                    >{{ tech.role }}</span
                  >
                </div>
              </div>
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div class="flex items-center gap-3">
        <Checkbox
          id="handover-read"
          :model-value="hasRead"
          @update:model-value="hasRead = $event === true"
        />
        <Label for="handover-read" class="cursor-pointer text-sm font-light">
          I have read the handover
        </Label>
      </div>

      <Button
        class="h-12 w-full gap-2 text-light bg-card border-[0.5px] border-border hover:bg-primary/10 cursor-alias"
        :disabled="!canAcknowledge"
        @click="onAcknowledge"
      >
        <ClipboardCheck class="size-5" :stroke-width="1.5" />
        Acknowledge handover
        <Check class="size-4" />
      </Button>
    </section>
  </aside>
</template>
