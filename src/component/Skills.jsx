import React from 'react';

const skills = [
    "devicon-html5-plain-wordmark",
    "devicon-css3-plain-wordmark",
    "devicon-bootstrap-plain-wordmark",
    "devicon-tailwindcss-plain-wordmark",
    "devicon-jquery-plain-wordmark",
    "devicon-c-plain-wordmark",
    "devicon-javascript-plain",
    "devicon-react-original-wordmark",
    "devicon-reactrouter-plain-wordmark",
    "devicon-redux-original",
    "devicon-vitejs-plain",
    "devicon-nodejs-plain-wordmark",
    "devicon-npm-original-wordmark",
    "devicon-json-plain",
    "devicon-firebase-plain-wordmark",
    "devicon-mongoose-original-wordmark",
    "devicon-mongodb-plain-wordmark",
    "devicon-express-original-wordmark",
    "devicon-vscode-plain-wordmark",
    "devicon-sass-original",
    "devicon-postman-plain-wordmark",
    "devicon-materialui-plain",
    "devicon-netlify-plain-wordmark",
    "devicon-vercel-original-wordmark",
    "devicon-github-original",
]

function Skills() {
    return (
        <div className='w-full mt-10 p-6 md:p-10 rounded-xl bg-[#0f0f10] [box-shadow:_0_10px_30px_rgb(0,0,0,0.6)]' data-aos="fade-up">
            <div className='flex items-center gap-3'>
                <span className='inline-block w-1.5 h-6 rounded bg-[#3452ff]'></span>
                <span className='text-white text-lg md:text-xl font-extrabold tracking-wide'>SKILLS</span>
            </div>
            <div className='mt-8 grid grid-cols-2 gap-4 md:grid-cols-5'>
                {skills.map((path, index) => (
                    <div
                        key={index}
                        className={`flex justify-center items-center rounded-lg p-6 bg-[#101014] border border-[#2a2a2a] hover:border-[#3a3a3a] transition-colors ${index === skills.length - 1 ? 'col-span-2 md:col-span-1' : ''}`}
                    >
                        <i className={`${path} text-6xl text-[#a3a6b0] group-hover:text-white ease-in`}></i>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Skills;
