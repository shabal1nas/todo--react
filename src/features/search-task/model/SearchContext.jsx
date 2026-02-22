import { createContext, useContext, useMemo } from 'react'
import useSearchTask from './useSearchTask'
import { TasksDataContext } from "@/entities/todo";

export const SearchDataContext = createContext({})
export const SearchActionsContext = createContext({})

export const SearchProvider = ({ children }) => {

  const { tasks } = useContext(TasksDataContext)
  const { filteredTasks, searchQuery, setSearchQuery } = useSearchTask(tasks)

  const data = useMemo(() => ({
    searchQuery,
    filteredTasks
  }), [searchQuery, filteredTasks])

  const actions = useMemo(() => ({
    setSearchQuery
  }), [setSearchQuery])


  return (
    <SearchDataContext.Provider value={data}>
      <SearchActionsContext.Provider value={actions}>
        {children}
      </SearchActionsContext.Provider>
    </SearchDataContext.Provider>
  )
}

