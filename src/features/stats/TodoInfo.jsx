import { memo, useContext, useMemo } from 'react'
import { TasksDataContext, TasksActionsContext } from '@/entities/todo'

const TodoInfo = (props) => {
  const { styles } = props
  const { tasks } = useContext(TasksDataContext)
  const { deleteAllTasks } = useContext(TasksActionsContext)

  const total = tasks.length
  const hasTasks = total > 0
  const done = useMemo(() => {
    return tasks.filter(({ isDone }) => isDone).length
  }, [tasks])


  return (
    <div className={styles.info}>
      <div className={styles.totalTasks}>
        Done {done} from {total}
      </div>
      {hasTasks && (
        <button
          className={styles.deleteAllButton}
          type="button"
          onClick={deleteAllTasks}
        >
          Delete all
        </button>
      )}
    </div>
  )
}

export default memo(TodoInfo)