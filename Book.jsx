import HTMLFlipBook from 'react-pageflip'
import './Book.css'
import profile from './profile.jpg'
import about from './aboutme.jpeg'
import adisri from './adisri.jpeg'
import fixero from './fixero.jpeg'
import skills from './skills.jpeg'
import contact from './contact.jpeg'




const Book = () => {
  return (
    <>
    <HTMLFlipBook height={600} width={400} showCover={true} size='fixed'>
        <div className="page">
            <div className="content1">
                <h1>Welcome to my portfolio</h1>
                <h2>Where ideas turn into innovation!!</h2>
                <img src={profile} alt="profile" />
                <p>SANJUSRI V</p>
                <p>AI & DS | Developer | Innovator</p>
                <p>This portfolio is not about what I know,but about what I am capable of building</p>


            </div>
        </div>
         <div className="page">
            <div className="content2">
                <h1>ABOUT ME</h1>
                <img src={about} alt="image" />
                <h2>Curious mind. Creative builder. Future-focused technologist</h2>
                <p>I’m a technology enthusiast driven by curiosity and creativity, with a strong interest in Artificial Intelligence and modern digital tools. I enjoy transforming ideas into intelligent, user-focused solutions through continuous learning and experimentation. Working at the intersection of logic and imagination, I turn problem-solving into innovation. For me, technology is not just functional—it’s a way to shape meaningful experiences and the future.</p>
            </div>
        </div>
        <div className="page">
            <div className="content3">
                <h1>MY PROJECTS</h1>
                <img src={adisri} alt="profile" />
                <h2>ADISRI.AI</h2>
                <h3>A companion for the moments when silence feels heavy.</h3>
                <p>Conceptualizing and building an interactive AI watch with a hologram-based 3D avatar for real-time user engagement.Planning features like mood detection, conversation support, productivity tools, and smart notifications.Working on design framework, prototype flow, and early-stage AI modules.</p>
            </div>
        </div>
         <div className="page">
            <div className="content4">
                <h1>AI DEVICE DIAGONISTIC</h1>
                <img src={fixero} alt="profile" />
                <h2>FIXORA</h2>
                <h3>Every small fault has a smart solution</h3>
                <h4>AI that sees the fault before humans feel the failure</h4>
                <p>Built an AI-powered robot that scans phones, laptops, and vehicles to detect small issues using computer vision, gives fix suggestions, and locates nearby service shops using Maps API.</p>
            </div>
        </div>
         <div className="page">
            <div className="content5">
                <h1>SKILLS</h1>
                <img src={skills} alt="profile" />
                <h2>Technical Skills</h2>
                <p>Python | Machine Learning | Deep Learning |Data Analysis | SQL | APIs | Git & GitHub</p>
                <h3>AI / Data Science Tools</h3>
                <p>NumPy, Pandas | Matplotlib / Seaborn | Scikit-learn | TensorFlow / PyTorch | OpenCV | Streamlit / Flask</p>
                <h4>Other Skills</h4>
                <p>Problem-solving | UI/UX thinking | Communication | Research</p>
            </div>
        </div>
         <div className="page">
             <div className="content6">
                <h1>CONTACT</h1>
                <img src={contact} alt="profile" />
                <h2>Let’s Build Something Intelligent Together</h2>
                <p>Have an idea, a problem, or a collaboration in mind?I’m always open to conversations that lead to innovation.</p>
                <h3>EMAIL</h3>
                <a href="mailto:sanjusri0915@email.com">sanjusri0915@email.com</a>
                <h4>LINKEDIN</h4>
                <a href="https://www.linkedin.com/in/sanjusri-v-8286bb385?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app">https://www.linkedin.com/in/sanjusri-v-8286bb385?utm_source=share&utm_campaign=share_via&
                utm_content=profile&utm_medium=android_app</a>
                <h5>GITHUB</h5>
                <a href="https://github.com/Sanjusri21">https://github.com/Sanjusri21</a>
                <h6>Technology connects systems. Conversations connect people</h6>
              </div>
            </div>

    </HTMLFlipBook>
    </>
  );
};

export default Book
