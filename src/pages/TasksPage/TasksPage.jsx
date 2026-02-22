import { useContext } from 'react'
import { TasksDataContext } from '@/entities/todo'
import { TasksProvider } from '@/entities/todo'
import { SearchProvider } from '@/features/search-task/model/SearchContext'
import Todo from '@/widgets/Todo'

const TasksPageContent = () => {
  const { tasks } = useContext(TasksDataContext)

  return (
    <SearchProvider items={tasks}>
      <Todo />
    </SearchProvider>
  )
}

const TasksPage = () => {
  return (
    <TasksProvider>
      <TasksPageContent />
    </TasksProvider>
  )
}

export default TasksPage