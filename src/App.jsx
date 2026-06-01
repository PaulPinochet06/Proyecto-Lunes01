
import './App.css'
import Tarjeta from './Tarjeta.jsx'
import Tarjeta2 from './Tarjeta2.jsx'
import Saludo from './Saludo.jsx'
import TarjetaPersonal from './TarjetaPersonal.jsx'
import Saludo2 from './Saludo2.jsx'
import SaludoEstudiante from './SaludoEstudiante.jsx'

function App() {

  return (
    <> 
      <Tarjeta />
      <Tarjeta2 titulo="Mi tarjeta personalizada"/>
      <Tarjeta2 titulo="Clase 2 de React"/>
      <Saludo />
      <TarjetaPersonal/>
      <TarjetaPersonal/>
      <Saludo2 nombre="Paul" edad={19} />
      <SaludoEstudiante nombre="Paul" edad={19} materia={React}/>
      <SaludoEstudiante nombre="Ana" edad={20} materia="Seguridad informatica"/>
      <SaludoEstudiante nombre="Pablo" edad={19} materia="Base de datos estructuradas"/>

    </>
  )
}

export default App
