import styled from "styled-components";
import bg from "./img/bg.png";
import {MainLayout} from "./Styles/layout";
import Orb from "./Components/Orb/orb";
import Navigation from "./Components/Navigation/navigation";
import React from "react";
import { useMemo,useState } from "react"
import Dashboard from "./Components/Dashboard/dashboard";
import Expenses from "./Components/Expenses/expenses";
import Incomes from "./Components/Incomes/incomes";
import {useGlobalContext} from "./Context/globalContext";
import History from "./Components/History/history";


function App(){
    const[active, setActive] = useState(1);
    const orbMemo=useMemo(()=>{
        return <Orb/>
    },[])
    const displayData=()=>{
        switch(active){
            case 1:
                return <Dashboard/>
            case 2:
                return <History/>
            case 3:
                return <Incomes/>
            case 4:
                return <Expenses/>
            default:
                return <Dashboard/>

        }
    }
    return (
        <AppStyled  bg={bg} className="App">
            {orbMemo}
            <MainLayout>
                <Navigation active={active} setActive={setActive} />
                <main>
                    {displayData()}
                </main>
            </MainLayout>
        </AppStyled>
    );
}

const AppStyled=styled.div`
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    height: auto;
    background-image: url(${props => props.bg});
    position: relative;
    min-width: 0;

    main{
        flex: 1 1 0;
        min-width: 0;
        width: auto;
        background: rgba(252, 246, 249, 0.78);
        border: 3px solid #FFFFFF;
        backdrop-filter: blur(4.5px);
        border-radius: 32px;
        overflow-x: hidden;
        box-sizing: border-box;
        &::-webkit-scrollbar{
            width: 0;
        }
    }

    @media screen and (max-width: 900px) {
        padding-bottom: 2rem;

        main {
            border-radius: 24px;
            margin-top: 0;
            min-height: auto;
        }
    }
`;
export default App;