import logo from './assets/logo.jpg'
import Content from './components/Content'
import Cards from './components/cards'
const APP=()=>{
  const nav=[{lin:"home"},{lin:"about"},{lin:"contact"},{lin:"help"}]
  return(
    <>
    <nav>
    <div className="navbar">
      <div>
        <img className="image" src={logo} alt='logo'/>
      </div>
      <div className="link">
        {nav.map((e,index)=>(
         <a href={e.lin} key={index} className="anchor">{e.lin}</a>
        ))}
      </div>
    </div>
    </nav>
    <main>
      <Content/>
    </main>
    <section>
      <Cards/>
    </section>
    
      </>
  )
}
export default APP
