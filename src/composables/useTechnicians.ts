import { computed, ref } from 'vue'
import { useTechniciansQuery } from '@/queries/useTechniciansQuery'
import { getInitials } from '@/helpers/getInitials'

const selectedIndex = ref(0)

export const useTechnicians = () => {
  const { data, error } = useTechniciansQuery()
  const numberOfTechnicians = data.value?.length
  const technicians = computed(() =>
    (data.value ?? []).map((item) => ({
      name: item.technicians_name,
      role: item.technicians_role,
      initials: getInitials(item.technicians_name),
    })),
  )

  const selectedTechnician = computed(() => technicians.value[selectedIndex.value] ?? null)

  return {
    technicians,
    selectedIndex,
    selectedTechnician,
    numberOfTechnicians,
    error,
  }
}
