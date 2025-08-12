// CustomContextMenu.tsx
'use client'
import React from 'react'

interface Props {
  visible: boolean
  position: { x: number; y: number }
  onExpand: () => void

}

const CustomContextMenu = ({
  visible,
  position,
  onExpand,

}: Props) => {
  if (!visible) return null

  return (
    <ul
    className="absolute z-50 bg-white shadow-lg border rounded-md text-sm"
    style={{ top: position.y, left: position.x }}
  >
<li
  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
  onClick={() => {
    console.log('[ContextMenu] Expand clicked')
    onExpand()
  }}
>
  Expand
</li>
  </ul>

  )
}

export default CustomContextMenu
