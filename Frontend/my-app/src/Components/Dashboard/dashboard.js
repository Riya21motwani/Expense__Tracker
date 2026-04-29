import React from "react";
import styled from "styled-components";
import {InnerLayout} from "../../Styles/layout";
import Chart from "../Chart/chart";
import {useGlobalContext} from "../../Context/globalContext";
import {dollar} from "../../Utils/icons";
import {useEffect} from "react";
import History from "../History/history";
function Dashboard() {
    const {totalExpenses,incomes, expenses, totalIncome, totalBalance, getIncomes, getExpenses } = useGlobalContext()
    useEffect(() => {
        getIncomes()
        getExpenses()
    }, [])

    return (
        <DashboardStyled>
            <InnerLayout>
                <h2>All Transactions</h2>
                <div className="stats-con">
                    <div className="chart-con">
                        <Chart/>
                        <div className="amount-con">
                            <div className="income">
                                <h2>Total Income</h2>
                                <p>
                                    {dollar} {totalIncome()}
                                </p>
                            </div>
                            <div className="expense">
                                <h2>Total Expense</h2>
                                <p>
                                    {dollar} {totalExpenses()}
                                </p>
                            </div>
                            <div className="balance">
                                <h2>Total Balance</h2>
                                <p>
                                    {dollar} {totalBalance()}
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="history-con">
                        <History/>
                        <h2 className="salary-title">Min<span>Salary</span>Max</h2>
                        <div className="salary-item">
                            <p>
                                ₹{Math.min(...incomes.map(item => item.amount))}
                            </p>
                            <p>
                                ₹{Math.max(...incomes.map(item => item.amount))}
                            </p>
                        </div>
                        <h2 className="salary-title">Min<span>Expense</span>Max</h2>
                        <div className="salary-item">
                            <p>
                                ₹{Math.min(...expenses.map(item => item.amount))}
                            </p>
                            <p>
                                ₹{Math.max(...expenses.map(item => item.amount))}
                            </p>
                        </div>
                    </div>
                </div>
            </InnerLayout>
        </DashboardStyled>
    )
}

const DashboardStyled = styled.div`
    .stats-con{
        display: grid;
        grid-template-columns: 3fr 2fr;
        gap: 2rem;
        min-width: 0;
        width: 100%;
        .chart-con{
            grid-column: 1;
            min-width: 0;
            width: 100%;
            .amount-con{
                display: grid;
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 1.5rem;
                margin-top: 2rem;
                min-width: 0;
                width: 100%;
                .income, .expense, .balance{
                    background: #FCF6F9;
                    border: 2px solid #FFFFFF;
                    box-shadow: 0px 1px 15px rgba(0, 0, 0, 0.06);
                    border-radius: 20px;
                    padding: 1rem;
                    min-width: 0;
                    width: 100%;
                    p{
                        font-size: 2rem;
                        font-weight: 700;
                        overflow-wrap: break-word;
                        word-break: break-word;
                        white-space: normal;
                        min-width: 0;
                        margin: 0;
                    }
                }

                .balance{
                    grid-column: 1 / -1;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                    p{
                        color: var(--color-green);
                        opacity: 0.6;
                        font-size: 2.2rem;
                    }
                }
            }
        }

        .history-con{
            grid-column: 2;
            min-width: 0;
            width: 100%;
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
            h2{
                margin: 0;
                font-size: 1.8rem;
                line-height: 1.2;
            }
            .salary-title{
                font-size: 1.1rem;
                span{
                    font-size: 1.4rem;
                }
            }
            .salary-item{
                background: #FCF6F9;
                border: 2px solid #FFFFFF;
                box-shadow: 0px 1px 15px rgba(0, 0, 0, 0.06);
                padding: 1rem;
                border-radius: 20px;
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 1rem;
                min-width: 0;
                flex-wrap: wrap;
                width: 100%;
                p{
                    font-weight: 600;
                    font-size: 1.4rem;
                    white-space: normal;
                    word-break: break-word;
                    min-width: 0;
                    margin: 0;
                    flex: 1 1 45%;
                }
            }
        }
    }

    @media screen and (max-width: 1024px) {
        .stats-con {
            grid-template-columns: 1fr;
        }

        .chart-con,
        .history-con {
            grid-column: auto;
            width: 100%;
        }

        .amount-con {
            grid-template-columns: 1fr;
            gap: 1rem;
        }

        .income, .expense, .balance {
            padding: 0.9rem;
        }

        .income, .expense, .balance p {
            font-size: 1.75rem;
        }

        .balance p {
            font-size: 1.9rem;
        }

        .salary-item {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.75rem;
            width: 100%;
        }

        .salary-item p {
            font-size: 1.2rem;
            flex: 1 1 100%;
        }

        .salary-title {
            font-size: 1rem;
        }

        .salary-title span {
            font-size: 1.3rem;
        }
    }

    @media screen and (max-width: 768px) {
        .income, .expense, .balance {
            padding: 0.8rem;
        }

        .income, .expense, .balance p {
            font-size: 1.45rem;
        }

        .balance p {
            font-size: 1.7rem;
        }

        .history-con {
            gap: 1rem;
        }

        .salary-item {
            padding: 0.85rem;
        }

        .salary-item p {
            font-size: 1rem;
        }

        .history-con h2 {
            font-size: 1.4rem;
        }
    }

    @media screen and (max-width: 600px) {
        .stats-con {
            gap: 1rem;
        }

        .income, .expense, .balance {
            padding: 0.75rem;
        }

        .income, .expense, .balance p {
            font-size: 1.25rem;
        }

        .balance p {
            font-size: 1.5rem;
        }

        .salary-item {
            padding: 0.8rem;
        }

        .salary-item p {
            font-size: 0.95rem;
        }

        .history-con h2 {
            font-size: 1.2rem;
        }
    }
`;

export default Dashboard