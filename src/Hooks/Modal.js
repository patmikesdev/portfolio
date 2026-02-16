// import { useReducer } from 'react'

// const defaultModalProps = {
//     bodyType: null,
//     destination: null,
//     showing: false,
//     dialogClass: '',
//     contentClass: '', 
//     size: null,
//     customContent: null,
//     callback: null,
// }

// export default function useModal() {
//     return useReducer(modalReducer, defaultModalProps);

//     function modalReducer(oldProps, newProps) {
//         if (!newProps) return { ...defaultModalProps }
//         else return { ...oldProps, ...newProps }
//     }
// }