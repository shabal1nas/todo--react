import { createContext, useMemo } from 'react'
import useTasks from './useTasks'
import useIncompleteTaskScroll from '@/entities/todo/model/useIncompleteTaskScroll'

export const TasksDataContext = createContext({})
export const TasksActionsContext = createContext({})

export const TasksProvider = (props) => {
  const { children } = props

  const {
    tasks,
    deleteTask,
    deleteAllTasks,
    toggleTaskComplete,
    newTaskInputRef,
    addTask,
    disappearingTaskId,
    appearingTaskId,
  } = useTasks()

  const {
    firstIncompleteTaskRef,
    firstIncompleteTaskId,
  } = useIncompleteTaskScroll(tasks)


  const data = useMemo(() => ({
    tasks,
    disappearingTaskId,
    appearingTaskId,
    firstIncompleteTaskId,
  }),[
    tasks,
    disappearingTaskId,
    appearingTaskId,
    firstIncompleteTaskId
  ])

  const actions = useMemo(() => ({
    deleteTask,
    deleteAllTasks,
    toggleTaskComplete,
    newTaskInputRef,
    addTask,
    firstIncompleteTaskRef
  }), [
    deleteTask,
    deleteAllTasks,
    toggleTaskComplete,
    newTaskInputRef,
    addTask,
    firstIncompleteTaskRef
  ])

  return (
    <TasksDataContext.Provider value={data}>
      <TasksActionsContext.Provider value={actions}>
        {children}
      </TasksActionsContext.Provider>
    </TasksDataContext.Provider>
  )
}