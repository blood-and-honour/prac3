import { TextField, Button, Select, MenuItem, FormControl, InputLabel } from '@mui/material'
import NumberWidget from '../components/NumberWidget/NumberWidget'

const HomePage = () => {
  return (
    <div style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ marginBottom: '40px', textAlign: 'center' }}>Практическая работа 3</h1>
      
      {/* Задание 1: Исследование компонентов */}
      <section style={{ marginBottom: '60px' }}>
        <h2 style={{ marginBottom: '20px' }}>1. Исследование компонентов MUI</h2>
        
        <div style={{ 
          display: 'grid', 
          gap: '30px', 
          gridTemplateColumns: 'repeat(2, 1fr)',
          background: '#f5f5f5',
          padding: '20px',
          borderRadius: '16px'
        }}>
          {/* TextField */}
          <div>
            <h3 style={{ marginBottom: '10px' }}>TextField</h3>
            <TextField 
              label="Пример поля" 
              variant="outlined" 
              placeholder="Введите текст..."
              helperText="Это вспомогательный текст"
              fullWidth
            />
          </div>

          {/* Button */}
          <div>
            <h3 style={{ marginBottom: '10px' }}>Button</h3>
            <Button variant="contained" color="primary" style={{ marginRight: '10px' }}>
              Primary
            </Button>
            <Button variant="outlined" color="secondary">
              Secondary
            </Button>
          </div>

          {/* Select */}
          <div>
            <h3 style={{ marginBottom: '10px' }}>Select (Dropdown)</h3>
            <FormControl fullWidth>
              <InputLabel>Выберите опцию</InputLabel>
              <Select value="" label="Выберите опцию">
                <MenuItem value={1}>Опция 1</MenuItem>
                <MenuItem value={2}>Опция 2</MenuItem>
                <MenuItem value={3}>Опция 3</MenuItem>
              </Select>
            </FormControl>
          </div>
        </div>
      </section>

      {/* Задание 4: Множественное использование NumberWidget */}
      <section>
        <h2 style={{ marginBottom: '20px' }}>2. NumberWidget (4 экземпляра)</h2>
        <div style={{ 
          display: 'grid', 
          gap: '24px', 
          gridTemplateColumns: 'repeat(2, 1fr)' 
        }}>
          <NumberWidget initialValue={0} />
          <NumberWidget initialValue={25} />
          <NumberWidget initialValue={50} />
          <NumberWidget initialValue={100} />
        </div>
      </section>
    </div>
  )
}

export default HomePage