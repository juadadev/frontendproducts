import React from 'react'

export const BotonBackup = ({makeBackup}) => {
  return (
    <button className="text-white bg-[#047857] hover:bg-[#065f46] focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2" onClick={makeBackup}>
        Realizar Backup
    </button>
  )
}
