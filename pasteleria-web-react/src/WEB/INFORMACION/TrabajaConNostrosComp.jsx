import React, { useState, useEffect } from 'react';

function TrabajaConNostrosComp(){

    // Estado para almacenar los elementos de la lista
    const [items, setItems] = useState([]);

    // Lógica para cargar contenido cuando el componente se monta
    useEffect(() => {
        // Esta función se ejecuta al montar el componente   
        const jobs = [
            { title: 'Pastelero y/o asistente de pastelería', descri: 'Características de tu perfil', 
                detalle :[
                    'Egresado de un instituto gastronómico o de pastelería / panificación. (Deseable)',
                    'Mínimo 02 años de experiencia en panadería o pastelería.',
                    'Conocimiento en la elaboración de masa hojaldres, croissants y otros productos desde cero.',
                    'Manejo y uso de equipos de panadería, incluyendo amasadoras, laminadoras, boleadoras semiautomáticas, hornos rotativos y hornos de piso.'
                ],
                requi: 'Requisitos del Puesto:  1 año de experiencia' },

            { title: 'Atención al cliente vitrina', descri: 'Comunicar los argumentos de venta de los productos y atributos principales de los postres de la Pastelería',                 
                detalle :[],
                requi: 'Requisitos del Puesto:  Sin experiencia o con expericia' },
        ];

        // Actualizar el estado con la lista de elementos
        setItems(jobs);
    }, []); // El array vacío asegura que esto solo se ejecute una vez al montar el componente


    
    return (
        <>
        <div className="trabaja-con-nostros">
            <div className="contenedor" id="about-us">
                <div className="descripcion">
                    <h2>¿Quiénes Somos?</h2><br/>
                    <p style={{ textAlign: 'justify' }}>Pastelería Diego’s S.A.S. se ha consolidado como un referente en la repostería regional, actualmente
                        la
                        sede
                        principal está ubicada en Pucallpa; destacándose por su dedicación a la calidad y la creatividad en
                        la
                        elaboración de dulces y postres. Desde su fundación, ha ofrecido una variada gama de productos,
                        desde
                        tradicionales pasteles hasta innovadoras creaciones de temporada. Su capacidad para experimentar con
                        nuevos
                        sabores, técnicas y presentaciones ha mantenido su oferta fresca y emocionante, con pasteles
                        personalizados
                        y postres temáticos que reflejan las últimas tendencias en repostería.</p>
                </div>
            </div>

            <div className="banner">
                <div className="contenedor"></div>
            </div>

            <div className="section">
                <section className="contenedor" id="job-opportunities">
                    <h2>Oportunidades de Empleo</h2>
                    <ul id="job-list">

                        {/* Los empleos se insertarán aquí con JavaScript */}

                        {items.map((item, index) => (
                            <li key={index}>   <strong>{item.title}</strong><br/>{item.descri}<br/><em><strong>{item.requi}</strong></em> 
                            
                                <ul>
                                    {item.detalle.map((texto, ind) => (
                                        <li key={ind}>{texto}</li>
                                    ))}
                                </ul>


                            </li>
                        ))}

                    </ul>
                </section>

                <section className="contenedor" id="benefits">
                    <h2>Beneficios</h2>
                    <ul>
                        <li>Salario competitivo</li>
                        <li>Oportunidades de crecimiento profesional</li>
                        <li>Ambiente de trabajo colaborativo</li>
                        <li>[Otros beneficios]</li>
                    </ul>
                </section>

                <section className="contenedor" id="how-to-apply">
                    <h2>Cómo Aplicar</h2>
                    <p>
                        1. Revisa nuestras oportunidades de empleo.<br/>
                        2. Envía tu currículum a <a href="mailto:trabajo@diegos.com.pe">trabajo@diegos.com.pe</a>.<br/>
                        3. Espera nuestra confirmación y próximos pasos.
                    </p>
                </section>
            </div>
        </div>
        </>
    )
}

export default TrabajaConNostrosComp;