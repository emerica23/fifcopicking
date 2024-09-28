import React, { useState } from 'react';
import { SectionList, Text, View, TouchableOpacity } from 'react-native';
import data from './data'; // Importa los datos desde tu archivo
import datos from './datos'; // Importa los datos desde tu archivo

// const MySectionList = () => {

    // Crea un estado que guarda qué secciones están visibles
//   const [visibleSections, setVisibleSections] = useState({});

//   // Función para alternar la visibilidad de una sección
//   const toggleSection = (title) => {
//     setVisibleSections((prev) => ({
//       ...prev,
//       [title]: !prev[title],  // Alterna el valor booleano de la visibilidad de la sección
//     }));
//   };

//   return (
//     <SectionList
//       sections={data}
//       keyExtractor={(item) => item.id.toString()}
      
//       // Renderiza cada elemento si la sección está visible
//       renderItem={({ item, section }) => (
//         visibleSections[section.title] ? <Text style={{ padding: 10 }}>{item.name}</Text> : null
//       )}
      
//       // Renderiza el header de cada sección como un botón que alterna la visibilidad
//       renderSectionHeader={({ section: { title } }) => (
//         <TouchableOpacity onPress={() => toggleSection(title)}>
//           <View style={{ backgroundColor: '#f8f8f8', padding: 8 }}>
//             <Text style={{ fontWeight: 'bold', fontSize: 16 }}>
//               {title} {visibleSections[title] ? '-' : '+'}  {/* Mostrar un indicador de si está expandido o no */}
//             </Text>
//           </View>
//         </TouchableOpacity>
//       )}
//     />
//   );
// };

// export default MySectionList;

  const groupByBahia = (list) => {
    return list.reduce((acc, item) => {
      const { BAHIA } = item;
      if (!acc[BAHIA]) {
        acc[BAHIA] = [];
      }
      acc[BAHIA].push(item);
      return acc;
    }, {});
  };


  const GroupedList = () => {
    const groupedData = groupByBahia(data);
    const [openGroup, setOpenGroup] = useState(null); // Estado para controlar los grupos expandidos
  
    // Función para alternar el grupo abierto
    const toggleGroup = (bahia) => {
      setOpenGroup(openGroup === bahia ? null : bahia);
    };
  
    return (
      <div>
        {Object.keys(groupedData).map((bahia) => (
          <div key={bahia} style={{ marginBottom: '20px' }}>
            {/* Título del grupo */}
            <div
              style={{ cursor: 'pointer', fontWeight: 'bold', fontSize: '18px' }}
              onClick={() => toggleGroup(bahia)}
            >
              BAHIA {bahia} ({groupedData[bahia].length} items)
            </div>
  
            {/* Lista expandible */}
            {openGroup === bahia && (
              <ul>
                {groupedData[bahia].map((item, index) => (
                  <li key={index}>
                    <strong>Producto:</strong> {item.MAKTX}, <strong>Cantidad:</strong> {item.CANTIDAD}, <strong>Camión:</strong> {item.CAMION}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    );
  };

  export default GroupedList;  

  