import useLayout from '#Context/Layout'
import useModal from '#Context/Modal'
import useControlledInput from '#Hooks/InputControl'
import WideContact from './WideContact.js'
import MobileContact from './MobileContact.js'
import {useCallback, useRef, useState} from 'react'
import './styles.css'

export default function Contact() {
    const { platform } = useLayout();
    const { setModalProps } = useModal();
    const form = useRef(null)
    let [nameProps, resetName] = useControlledInput('');
    let [emailProps, resetEmail] = useControlledInput('');
    let [messageProps, resetMessage] = useControlledInput('');
    const [attachments, setAttachments] = useState([]); 
    const fileUpload = useRef(null)

    const submitHandler = useCallback(e => {
        let error = null; 
        e.preventDefault();
        e.stopPropagation();
        let formData = new FormData(form.current);
        fetch('/api/message/send', {
            method: 'POST',
            // headers: new Headers({ 'Content-Type': 'multipart/form-data'}),  //also needed boundary condition to work properly, just let defaults do the work
            body: formData
        })
            .then(r => {
                if (!r.ok) error = { status: r.status }; 
                let type = r.headers.get("Content-Type").split(';')[0] //header also had charset info I don't care about
                if (type === 'application/json') return r.json()
                else throw new Error(`Got unexpected Content-Type: ${type}, status: ${r.status}`)
            })
            .then(r => {
                if (error) {
                    throw new Error(r.msg)
                }
                else {
                    //success modal
                    let content = []; //needs to be an array so JSX can map over it with expression, no statement
                    for (let [field, value] of Object.entries(r)){
                        content.push({field, value})
                    }
                    setModalProps({
                        showing: true,
                        bodyType: 'messageSuccess',
                        size: '',
                        dialogClassName: 'contactModal',
                        customContent: content, 
                        callback: () => {
                            resetName(); 
                            resetEmail(); 
                            resetMessage();
                            resetFiles(); 
                        }
                    })
                }
            })
            .catch(e => {
                //failure modal will go here
            })
    }, [])

    const resetFiles = useCallback(() => {
        fileUpload.current.files = (new DataTransfer()).files;
        setAttachments([])
    }, [])

    const uploadTrigger = useCallback(e => {
        if (attachments.length === 0) fileUpload.current.dispatchEvent(new MouseEvent('click', { detail: 0, bubbles: true }))
        else resetFiles(); 
    }, [attachments, resetFiles])

    const attach = useCallback(e => {
        let files = []
        for (let f of fileUpload.current.files) {
            files.push(f)
        }
        setAttachments(files)
    }, [])

    const props2pass = {form, nameProps, emailProps, messageProps, attachments, fileUpload, submitHandler, uploadTrigger, attach }
    
    if (platform === 'desktop') {
        return <WideContact {...props2pass}></WideContact>
    }
    else /*if (platform === 'mobile')*/ {
        return <MobileContact {...props2pass} ></MobileContact>
    }
}