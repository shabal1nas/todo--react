import { useMemo, useState } from 'react'

const useSearchTask = (tasks) => {

  const [searchQuery, setSearchQuery] = useState('')

  const filteredTasks = useMemo(() => {
    if (!tasks) return null
    const clear = searchQuery.trim().toLowerCase()

    return clear.length > 0
      ? tasks.filter(i => i.title.toLowerCase().includes(clear))
      : null
  }, [searchQuery, tasks])

  return { filteredTasks, searchQuery, setSearchQuery }
}

export default useSearchTask