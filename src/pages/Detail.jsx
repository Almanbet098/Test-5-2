import { useNavigate, useParams } from 'react-router-dom'
import { getTaskById } from '../services/taskStorage'

export default function Detail() {
  const { id } = useParams()
  const navigate = useNavigate()
  let task = null

  try {
    task = getTaskById(id)
  } catch (error) {
    console.log(error)
  }

  if (!task) {
    return (
      <div className='container'>
        <p
          style={{ cursor: 'pointer', color: '#0475FF', marginBottom: '36px' }}
          onClick={() => navigate(-1)}
        >
          ← Назад
        </p>
        <h1 style={{ marginBottom: '12px' }}>Задача не найдена</h1>
        <p>Вернитесь назад и выберите задачу из списка.</p>
      </div>
    )
  }

  return (
    <div className='container'>
      <p
        style={{ cursor: 'pointer', color: '#0475FF', marginBottom: '36px' }}
        onClick={() => navigate(-1)}
      >
        ← Назад
      </p>

      <div style={{ display: 'flex', gap: '24px', alignItems: 'center', flexWrap: 'wrap' }}>
        <h1>{task.title}</h1>
        {task.status === 'High' ? (
          <span
            style={{ backgroundColor: 'red', color: 'white', padding: '4px 24px', borderRadius: '30px' }}
          >
            {task.status}
          </span>
        ) : task.status === 'Middle' ? (
          <span
            style={{
              backgroundColor: 'orange',
              color: 'white',
              padding: '4px 24px',
              borderRadius: '30px',
            }}
          >
            {task.status}
          </span>
        ) : (
          <span
            style={{ backgroundColor: 'green', color: 'white', padding: '4px 24px', borderRadius: '30px' }}
          >
            {task.status || 'Normal'}
          </span>
        )}
      </div>

      <p style={{ marginTop: '16px', lineHeight: '1.6' }}>{task.text}</p>
    </div>
  )
}
