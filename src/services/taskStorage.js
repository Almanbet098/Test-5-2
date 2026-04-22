import seedData from '../db.json'

const STORAGE_KEY = 'cwork.tasks'

const seedTasks = Array.isArray(seedData.tasks)
  ? seedData.tasks.map((task) => ({
      ...task,
      id: Number(task.id),
      status: task.status || 'Normal',
    }))
  : []

const persistTasks = (tasks) => {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}

const readTasks = () => {
  const storedTasks = window.localStorage.getItem(STORAGE_KEY)

  if (!storedTasks) {
    persistTasks(seedTasks)
    return seedTasks
  }

  try {
    const parsedTasks = JSON.parse(storedTasks)

    if (!Array.isArray(parsedTasks)) {
      persistTasks(seedTasks)
      return seedTasks
    }

    return parsedTasks.map((task) => ({
      ...task,
      id: Number(task.id),
      status: task.status || 'Normal',
    }))
  } catch {
    persistTasks(seedTasks)
    return seedTasks
  }
}

export const getTasks = () => readTasks()

export const getTaskById = (id) =>
  readTasks().find((task) => String(task.id) === String(id)) ?? null

export const createTask = (taskData) => {
  const tasks = readTasks()
  const nextId = tasks.reduce((maxId, task) => Math.max(maxId, Number(task.id) || 0), 0) + 1
  const newTask = {
    id: nextId,
    title: taskData.title,
    text: taskData.text,
    description: taskData.description,
    status: taskData.status || 'Normal',
  }

  persistTasks([...tasks, newTask])
  return newTask
}

export const updateTask = (id, taskData) => {
  const tasks = readTasks()
  let updatedTask = null

  const nextTasks = tasks.map((task) => {
    if (String(task.id) !== String(id)) {
      return task
    }

    updatedTask = {
      ...task,
      ...taskData,
      id: task.id,
    }

    return updatedTask
  })

  if (!updatedTask) {
    throw new Error('Task not found')
  }

  persistTasks(nextTasks)
  return updatedTask
}

export const removeTask = (id) => {
  const tasks = readTasks()
  const nextTasks = tasks.filter((task) => String(task.id) !== String(id))

  if (nextTasks.length === tasks.length) {
    throw new Error('Task not found')
  }

  persistTasks(nextTasks)
}
