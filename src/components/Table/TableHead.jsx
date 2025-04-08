import React from 'react'

export const TableHead = () => {

    const THEAD = [
        "Nombre",
        "Precio",
        "Cantidad",
        "Descripcion",
        "Acciones"
    ]

  return (
    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
            <tr>
                {THEAD.map((element, index) => (
                    <th key={index} scope="col" className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        {element}
                    </th>
                ))}
                
            </tr>
        </thead>
  )
}
