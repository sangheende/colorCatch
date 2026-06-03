import "../styles/pages/home.css"
import Button from '../components/Button'
import Input from '../components/Input'

const Home = () => {
    return<div className="home">
        <h1 className="logo">
            <span className="none">ColorCatch</span>
        </h1>
        <section className="info">
            <div className="info__input">
                <span className="label">닉네임</span>
                <Input placeholder="컬러캐치"/>
            </div>
            <div className="info__input">
                <span className="label">캐치 팔레트 사이트</span>
                <div className="button__group">
                    <Button type={"secondary large select"} text={"2x2"}/>
                    <Button type={"secondary large"} text={"3x3"}/>
                    <Button type={"secondary large"} text={"4x4"}/>

                </div>
            </div>
        </section>
        <div className="bottom__fixed">
            <Button type={"primary large"} text={"시작하기"}/>
        </div>
    </div>
}

export default Home