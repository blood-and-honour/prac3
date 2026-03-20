import { useState } from 'react'
import { TextField, Button } from '@mui/material'

// Интерфейс пропсов - "черный ящик" видит только initialValue
interface NumberWidgetProps {
  initialValue: number
}

// Компонент A: Поле ввода числа
const InputNumber: React.FC<{ value: number; onChange: (value: number) => void }> = ({ value, onChange }) => {
  return (
    <TextField
      type="number"
      label="Введите число"
      variant="outlined"
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      size="small"
      fullWidth
    />
  )
}

// Компонент B: Кнопка, меняющая цвет в зависимости от значения
const ColorButton: React.FC<{ value: number; onTransform: () => void }> = ({ value, onTransform }) => {
  // Определяем цвет в зависимости от значения
  const getButtonColor = () => {
    if (value === 0) return 'success'      // зеленый для 0
    if (value === 25) return 'primary'     // синий для 25
    if (value === 50) return 'warning'     // оранжевый для 50
    if (value === 100) return 'error'      // красный для 100
    
    // Для любых других значений (когда пользователь меняет число)
    if (value > 100) return 'error'
    if (value > 50) return 'warning'
    if (value > 20) return 'primary'
    if (value > 0) return 'success'
    if (value === 0) return 'info'
    return 'error'
  }

  return (
    <Button 
      variant="contained" 
      color={getButtonColor()}
      onClick={onTransform}
      fullWidth
    >
      Преобразовать ({value})
    </Button>
  )
}

// Компонент C: Отображение преобразованного значения
const DisplayValue: React.FC<{ value: number }> = ({ value }) => {
  // Логика преобразования (умножаем на 2)
  const transformedValue = value * 2

  return (
    <TextField
      label="Преобразованное значение"
      variant="outlined"
      value={transformedValue}
      InputProps={{ readOnly: true }}
      size="small"
      fullWidth
    />
  )
}

// Главный компонент NumberWidget (черный ящик)
const NumberWidget: React.FC<NumberWidgetProps> = ({ initialValue }) => {
  // Внутреннее состояние - снаружи не видно
  const [number, setNumber] = useState<number>(initialValue)
  const [transformed, setTransformed] = useState<number>(initialValue * 2)

  // Логика преобразования
  const handleTransform = () => {
    setTransformed(number * 2)
  }

  return (
    <div style={{ 
      border: '1px solid #e0e0e0',
      borderRadius: '16px',
      padding: '20px',
      background: 'white',
      boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
    }}>
      <h3 style={{ marginTop: 0, marginBottom: '16px', textAlign: 'center', color: '#666' }}>
        Виджет (start: {initialValue})
      </h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <InputNumber value={number} onChange={setNumber} />
        <ColorButton value={number} onTransform={handleTransform} />
        <DisplayValue value={transformed} />
      </div>
    </div>
  )
}

export default NumberWidget