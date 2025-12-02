import React from 'react'
import { useRef } from 'react'
import TextField from '@mui/material/TextField';
import emailjs from '@emailjs/browser';

function Contact() {
    const form = useRef();

    const sendEmail = (e) => {
        e.preventDefault();

        emailjs.sendForm('service_6s1uxsd', 'template_tg4zwxz', form.current, 'rL-WbgluuPmnkq3AQ')
            .then((result) => {
                alert('Message sent successfully!');
                form.current.reset();
            })
            .catch((error) => {
                console.log(error.text);
            });
    };

    return (
        <div className='w-full mt-10 p-6 md:p-10 rounded-xl bg-[#0f0f10] [box-shadow:_0_10px_30px_rgb(0,0,0,0.6)]' data-aos="fade-up">
            <div className='flex items-center gap-3'>
                <span className='inline-block w-1.5 h-6 rounded bg-[#3452ff]'></span>
                <span className='text-white text-lg md:text-xl font-extrabold tracking-wide'>CONTACT ME</span>
            </div>

            <form action="" className='p-5 rounded mt-8 flex flex-wrap justify-between items-center bg-[#101014] border border-[#2a2a2a]' ref={form} onSubmit={sendEmail}>
                <TextField
                    id="outlined-basic"
                    label="Name"
                    variant="outlined"
                    name='name'
                    required
                    className='w-full bg-black md:w-[49%]'
                    sx={{
                        input: { color: 'white' },
                        label: { color: 'gray' },
                        '& .MuiOutlinedInput-root': {
                            '& fieldset': {
                                borderColor: 'gray',
                            },
                            '&:hover fieldset': {
                                borderColor: 'white',
                            },
                            '&.Mui-focused fieldset': {
                                borderColor: '#3452ff',
                            },
                        },
                    }}
                />
                <TextField
                    id="outlined-basic"
                    label="Email"
                    variant="outlined"
                    name='email'
                    required
                    className='w-full bg-black md:w-[49%]'
                    sx={{
                        mt: 2,
                        '@media (min-width: 1024px)': { mt: 0 },
                        input: { color: 'white' },
                        label: { color: 'gray' },
                        '& .MuiOutlinedInput-root': {
                            '& fieldset': {
                                borderColor: 'gray',
                            },
                            '&:hover fieldset': {
                                borderColor: 'white',
                            },
                            '&.Mui-focused fieldset': {
                                borderColor: '#3452ff',
                            },
                        },
                    }}
                />
                <TextField
                    id="outlined-basic"
                    label="Phone"
                    variant="outlined"
                    name='phone'
                    required
                    className='w-full bg-black'
                    sx={{
                        mt: 2,
                        input: { color: 'white' },
                        label: { color: 'gray' },
                        '& .MuiOutlinedInput-root': {
                            '& fieldset': {
                                borderColor: 'gray',
                            },
                            '&:hover fieldset': {
                                borderColor: 'white',
                            },
                            '&.Mui-focused fieldset': {
                                borderColor: '#3452ff',
                            },
                        },
                    }}
                />
                <TextField
                    id="outlined-basic"
                    label="Message"
                    variant="outlined"
                    multiline
                    rows={4}
                    name="message"
                    required
                    className="w-full bg-black"
                    sx={{
                        mt: 2,
                        '& .MuiInputBase-input': {
                            color: 'white',
                        },
                        '& .MuiInputLabel-root': {
                            color: 'gray',
                        },
                        '& .MuiOutlinedInput-root': {
                            '& fieldset': {
                                borderColor: 'gray',
                            },
                            '&:hover fieldset': {
                                borderColor: 'white',
                            },
                            '&.Mui-focused fieldset': {
                                borderColor: '#3452ff',
                            },
                        },
                    }}
                />
                <button type='submit' className='mt-6 w-full h-[46px] rounded-md bg-[#3452ff] text-white font-semibold hover:bg-[#2d46d9] focus:ring-4 focus:ring-[#3452ff]/30'>SEND MESSAGE</button>
            </form>
        </div>
    )
}

export default Contact
