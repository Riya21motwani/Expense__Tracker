import React from "react";
import styled from "styled-components";
import {useGlobalContext} from "../../Context/globalContext";

function History() {
    const {transactionHistory} = useGlobalContext()

    const [...history] = transactionHistory()

    return (


        <HistoryStyled>
            <h2>Recent History</h2>
            {history.map((item) =>{
                const {_id, title, amount, type} = item
                return (
                    <div key={_id} className="history-item">
                        <p style={{
                            color: type === 'expense' ? 'red' : 'var(--color-green)'
                        }}>
                            {title}
                        </p>

                        <p style={{
                            color: type === 'expense' ? 'red' : 'var(--color-green)'
                        }}>
                            {
                                type === 'expense' ? `-${amount <= 0 ? 0 : amount}` : `+${amount <= 0 ? 0: amount}`
                            }
                        </p>
                    </div>
                )
            })}
        </HistoryStyled>
    )
}

const HistoryStyled = styled.div`
    display: flex;
    flex-direction: column;
    gap: 1rem;
    min-width: 0;

    .history-item{
        width: 100%;
        background: #FCF6F9;
        border: 2px solid #FFFFFF;
        box-shadow: 0px 1px 15px rgba(0, 0, 0, 0.06);
        padding: 1rem;
        border-radius: 20px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 1rem;
        flex-wrap: wrap;
        min-width: 0;
        p{
            margin: 0;
            white-space: normal;
            overflow-wrap: break-word;
            word-break: break-word;
            flex: 1 1 100%;
        }
    }

    @media screen and (max-width: 768px) {
        .history-item{
            padding: 0.8rem;
            flex-direction: column;
            align-items: flex-start;
        }
        .history-item p {
            font-size: 1rem;
        }
    }
`;

export default History;