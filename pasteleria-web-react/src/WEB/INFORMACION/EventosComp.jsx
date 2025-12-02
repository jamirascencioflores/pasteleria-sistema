import ImgFotoSorteo from '../../assets/IMG/FOTOS/sorteo.jpg';
import ImgFotoInauguracion from '../../assets/IMG/FOTOS/inauguracion.jpg';
import ImgFotoMiss from '../../assets/IMG/FOTOS/miss.jpg';
import ImgFotoPrimavera from '../../assets/IMG/FOTOS/primavera.jpg';

function EventosComp(){

    return (
        <>
  

            <section class="eventos-section">
                <h1>Próximos Eventos</h1>
                
                <div class="evento">
                    <h2>GRAN SORTEO NAVIDEÑO EN PASTELERÍA DIEGO’S </h2>
                    <p class="fecha">Fecha: 06 de Diciembre del  2024</p>
                    <p>Participa de nuestro sorteo Navideño. Show infantil, sorteos, canastas y más....<b>LOS ESPERAMOS!!</b></p>
                    <img class="sorteo"
                    src={ImgFotoSorteo} alt="Sorteo navideño" />
                </div>
                
                <div class="evento">
                    <h2>CONOCE NUESTRA SEDE DE  CAMPO VERDE</h2>
                    <p class="fecha">Fecha: 18 de Octubre del 2024</p>
                    <p>Atención Campo Verde mañana viernes 11:00 AM gran sorteo en vivo desde la sede CAMPO VERDE Pasteleria Diego’s ‼️</p>
                    <img class="sorteo"
                    src={ImgFotoInauguracion} alt="Inauguración nueva sede" />
                </div>
                
                <div class="evento">
                    <h2>PRESENTES EN EL MISS PUCALLPA 2024</h2>
                    <p class="fecha">Fecha: 8 de Octubre del 2024</p>
                    <p>Saludamos a nuestra reyna la Srta.Jennyfer Vidaurre MISS PUCALLPA 2024 👑</p>
                    <img class="sorteo"
                    src={ImgFotoMiss} alt="Cine al aire libre" />
                </div>

                <div class="evento">
                    <h2>GRAN SORTEO PRIMAVERAL 🤩🎀✨🎉🌈BIENVENIDO 🌸 MES DE  SETIEMBRE  🎂🎀🌸🌈🥳</h2>
                    <p class="fecha">Fecha: 6 de Septiembre del 2024</p>
                    <p>Gran sorteo Vierne 06 de Septiembre  11:00 am en vivo desde la pagina de  Pasteleria Diego’s 🍰‼️ 👑</p>
                    <img class="sorteo"
                    src={ImgFotoPrimavera} alt="Cine al aire libre" />
                </div>
            </section>


        </>
    )
}

export default EventosComp;