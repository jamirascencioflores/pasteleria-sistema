import React from 'react';

function UbicanosComp(){
    
  // Crear la URL de Google Maps
  const googleMapsUrlSede1 = `https://www.google.com/maps?q=-8.385702447468512,-74.53809522973634`;
  const googleMapsUrlSede2 = `https://www.google.com/maps?q=-12.066036945979453,-77.04705874457694`;
  const googleMapsUrlSede3 = `https://www.google.com/maps?q=-12.05731191684419,-77.03773207986316`;

    return (
        <>
        <div className="ubicanos">
            <div className="contenedor">
                <div className="direcciones">
                    <div className="titulo-cabecera">Visítanos</div>
                    <div className="lista">
                        <div className="direccion">
                            <div className="sede">Sede Principal</div>
                            <div>JR. FITZCARRALD 290 URB. CERCADO DE PUCALLPA , Perú</div>
                            <div>
                                <a href={googleMapsUrlSede1} target="_blank" >
                                    <button type="button" className="boton-secundario">Ver en mapa</button>
                                </a>
                            </div>
                        </div>
                        <div className="direccion">
                            <div className="sede">Sede Lima</div>
                            <div>JR. FITZCARRALD 290 CERCADO DE LIMA , Perú</div>
                            <div>
                                <a href={googleMapsUrlSede2} target="_blank" >
                                    <button type="button" className="boton-secundario">Ver en mapa</button>
                                </a>
                            </div>
                        </div>
                        <div className="direccion">
                            <div className="sede">Sede Chiclayo</div>
                            <div>JR. FITZCARRALD 290 CERCADO DE Chiclayo , Perú</div>
                            <div>
                                <a href={googleMapsUrlSede3} target="_blank" >
                                    <button type="button" className="boton-secundario">Ver en mapa</button>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mapa">

                <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d986.7903042842677!2d-74.5389762377034!3d-8.385799001140336!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91a3bcfba9cbb489%3A0x62aa0c43dff60b84!2sPasteleria%20Diegos!5e0!3m2!1ses-419!2spe!4v1733118226648!5m2!1ses-419!2spe"
                        width="100%" 
                        height="100%" 
                        allowFullScreen
                        loading="lazy" />


                </div>
            </div>
        </div> 
        </>
    )
}

export default UbicanosComp;