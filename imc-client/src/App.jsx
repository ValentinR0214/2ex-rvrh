import { useState } from 'react'
import IMCController from './modules/imcController'

function App() {

  const [datos, setDatos] = useState({
    peso: 0,
    altura: 0
  });

  const [resultado, setResultado] = useState("");

  const handleChange = ({ target }) => {
    const {name, value} = target;

    setDatos(previous => {
      return {
        ...previous,
        [name]: value
      }
    })
  }

  const doIMC = async () => {
    const resp = await IMCController.doIMC(datos);
    setResultado(resp);
  }

  return (
    <>
      <nav className="navbar bg-body-tertiary">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">Ricardo Valentin Roque Hernandéz - 10-C</a>
        </div>
      </nav>

      <div className="container mt-4">
        <h2>Calculadora de IMC</h2>
        <hr />
        <div className="row">
          <div className="col-4">
            <div className="form-floating">
              <input onChange={(e) => handleChange(e)} type="number" className="form-control" name="peso" id="floatingInput" placeholder="peso" />
              <label for="floatingInput">Peso en Kg</label>
            </div>
          </div>
          <div className="col-4">
            <div className="form-floating">
              <input onChange={(e) => handleChange(e)} type="number" className="form-control" name="altura" id="floatingInput" placeholder="altura" />
              <label for="floatingInput">Altura en m</label>
            </div>
          </div>
          <div className="col-4">
            <button onClick={() => doIMC()} className="btn btn-primary col-12 h-100">Calcular IMC</button>
          </div>
        </div>
        <br />
        <h3>Resultado de IMC: {resultado}</h3>
      </div>
    </>
  )
}

export default App
