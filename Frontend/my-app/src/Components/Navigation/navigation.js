import React from 'react';
import styled from "styled-components";
import logo from "../../img/logo.png"
import {menuItems} from "../../Utils/menuitems";
import {signout} from "../../Utils/icons";

function Navigation({ active, setActive }) {

    return (
        <NavStyled>
            <div className="user-con">
                <img src={logo} alt="Expense Tracker Logo" />
                <div className="text">
                    <h2>Expense Tracker</h2>
                    <p>Track Your Money</p>
                </div>
            </div>
            <ul className="menu-items">
                {menuItems.map((item)=>{
                    return <li
                        key={item.id}
                        onClick={() => setActive(item.id)}
                        className={active === item.id ? 'active': ''}
                    >
                        {item.icon}
                        <span>{item.title}</span>
                    </li>
                })}
            </ul>
            <div className="bottom-nav">
                <li>
                    {signout} Sign Out
                </li>
            </div>
        </NavStyled>
    )
}

const NavStyled = styled.nav`
    padding: 2rem 1.5rem;
    width: 100%;
    max-width: 374px;
    min-width: 0;
    height: 100%;
    background: rgba(252, 246, 249, 0.78);
    border: 3px solid #FFFFFF;
    backdrop-filter: blur(4.5px);
    border-radius: 32px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 2rem;
    box-sizing: border-box;
    flex-shrink: 0;

    @media screen and (max-width: 900px) {
        width: 100%;
        max-width: 100%;
        height: auto;
        padding: 1.25rem 1rem;
        border-radius: 24px;

        .user-con{
            height: auto;
        }

        img{
            max-width: 100%;
            height: auto;
        }

        .menu-items li{
            padding-left: 0.75rem;
            grid-template-columns: 40px auto;
        }
    }

    @media screen and (max-width: 600px) {
        width: 100%;
        padding: 1rem 0.75rem;
        border-radius: 20px;

        .user-con{
            flex-wrap: wrap;
            gap: 0.75rem;
        }

        .user-con img{
            width: 60px;
            height: 60px;
        }

        .menu-items li{
            padding-left: 0.5rem;
            grid-template-columns: 32px auto;
        }

        .menu-items li i{
            font-size: 1.2rem;
        }
    }

    .user-con{
        height: 100px;
        display: flex;
        align-items: center;
        gap: 1rem;
        img{
            width: 80px;
            height: 80px;
            border-radius: 8px;
            object-fit: contain;
            background: #fcf6f9;
            border: 2px solid #FFFFFF;
            padding: .2rem;
            box-shadow: 0px 1px 17px rgba(0, 0, 0, 0.06);
        }
        h2{
            color: rgba(34, 34, 96, 1);
        }
        p{
            color: rgba(34, 34, 96, .6);
        }
    }

    .menu-items{
        flex: 1;
        display: flex;
        flex-direction: column;
        li{
            display: grid;
            grid-template-columns: 40px auto;
            align-items: center;
            margin: .6rem 0;
            font-weight: 500;
            cursor: pointer;
            transition: all .4s ease-in-out;
            color: rgba(34, 34, 96, .6);
            padding-left: 1rem;
            position: relative;
            i{
                color: rgba(34, 34, 96, 0.6);
                font-size: 1.4rem;
                transition: all .4s ease-in-out;
            }
        }
    }

    .active{
        color: rgba(34, 34, 96, 1) !important;
        i{
            color: rgba(34, 34, 96, 1) !important;
        }
        &::before{
            content: "";
            position: absolute;
            left: 0;
            top: 0;
            width: 4px;
            height: 100%;
            background: #222260;
            border-radius: 0 10px 10px 0;
        }
    }
`;

export default Navigation;