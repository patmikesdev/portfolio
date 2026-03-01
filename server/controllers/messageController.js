import Message from '#Message'
import multiparty from 'multiparty'; 
import { readFile } from 'fs/promises'

//note, accepting all files and storing them in the db represents a likely significant security vulnerability, 
//exercise was for educational purposes only, be sure not to ever execute any code from user submitted attachments

export function postMessage(req, res) {
    let form = new multiparty.Form()
    form.parse(req, (err, fields, files) => {
        // debugger; 
        readAttachments(files)
            .then(attachments => {
                let doc = {
                    name: fields.name[0],
                    email: fields.email[0],
                    text: fields.text[0],
                }
                if (attachments.length > 0) doc.files = attachments; 
                return Message.create(doc)
            })
            .then(msg => { 
                const { name, email, text } = msg; //don't need to return whole text or files back in response
                res.json({name, email, '# Attachments': msg.files.length})
             })
            .catch(e => {
                console.log(e.message)
                res.status(500).json({ msg: e.message })
            })
    })
}

function readAttachments(files) {
    return new Promise((resolve, reject) => {
        try {
            let promises = []; 
            // throw new Error('testing general error handling!')
            const { attachments } = files; 
            for (let a of attachments) {
                const { size, path, headers, originalFilename } = a; 
                if (size === 0) continue; 
                let p = readFile(path)
                    .then(buf => {
                        // throw new Error(`inner Error message`)
                        return {
                            filename: originalFilename, 
                            contentType: headers['content-type'], 
                            size, 
                            file: buf
                        }
                    })
                    .catch(e => {
                        console.log(e)
                        throw new Error(`Error in reading attachment ${originalFilename}`)
                    })
                promises.push(p); 
            }
            resolve(Promise.all(promises))
        }
        catch (e) {
            console.log(e)
            reject(new Error('Error occurred when reading attachments'))
        }
    })
}