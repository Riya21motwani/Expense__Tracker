import React from 'react';
import styled from "styled-components";
import DatePicker from 'react-datepicker'
import "react-datepicker/dist/react-datepicker.css";
import {useState} from "react";
import {useGlobalContext} from "../../Context/globalContext";
import Button from '../Button/button';
import { plus } from '../../Utils/icons';

function ExpenseForm() {
    const {addExpense,categorizeExpense,parseNaturalLanguage,error,setError} = useGlobalContext()

    const [inputState, setInputState] = useState({
        title: '',
        amount: '',
        date: '',
        category: '',
        description: '',
    })
    const [aiStatus, setAiStatus] = useState('')
    const [aiReason, setAiReason] = useState('')
    const [naturalLanguageText, setNaturalLanguageText] = useState('')
    const [parsingStatus, setParsingStatus] = useState('')

    const { title, amount, date, category, description } = inputState;

    const handleInput = name => e => {
        setInputState({...inputState, [name]: e.target.value})
        setError('')
        setAiStatus('')
        setAiReason('')
        setParsingStatus('')
    }

    const handleNaturalLanguageInput = (e) => {
        setNaturalLanguageText(e.target.value)
        setError('')
        setParsingStatus('')
    }

    const handleParseNaturalLanguage = async () => {
        if (!naturalLanguageText.trim()) {
            setError('Please enter some text to parse')
            return
        }
        setError('')
        setParsingStatus('Parsing...')

        const parsedData = await parseNaturalLanguage(naturalLanguageText.trim())
        if (parsedData) {
            setInputState({
                ...inputState,
                amount: parsedData.amount ? parsedData.amount.toString() : '',
                category: parsedData.category || '',
                date: parsedData.date ? new Date(parsedData.date) : '',
                description: parsedData.description || naturalLanguageText.trim()
            })
            setParsingStatus('✅ Parsed successfully!')
        } else {
            setParsingStatus('❌ Could not parse this text')
        }
    }

    const handleAutoCategorize = async () => {
        if (!title && !description) {
            setError('Enter a title or description first')
            return
        }
        setError('')
        setAiStatus('Categorizing...')
        const aiResult = await categorizeExpense({ title, description })
        if (aiResult?.category) {
            setInputState({
                ...inputState,
                category: aiResult.category,
                description: description || aiResult.reason
            })
            setAiStatus(`Category set to ${aiResult.category}`)
            setAiReason(aiResult.reason || '')
        } else {
            setAiStatus('Could not categorize this expense')
            setAiReason('')
        }
    }

    const handleSubmit = e => {
        e.preventDefault()
        addExpense(inputState)
        setInputState({
            title: '',
            amount: '',
            date: '',
            category: '',
            description: '',
        })
        setAiStatus('')
        setAiReason('')
        setNaturalLanguageText('')
        setParsingStatus('')
    }

    return(
        <ExpenseFormStyled onSubmit={handleSubmit}>
            {error && <p className='error'>{error}</p>}
            <div className="natural-language-section">
                <h3>💬 Quick Entry</h3>
                <div className="input-control">
                    <input
                        type="text"
                        value={naturalLanguageText}
                        placeholder='e.g., "Spent 500 on groceries today"'
                        onChange={handleNaturalLanguageInput}
                    />
                </div>
                <button type="button" className="parse-btn" onClick={handleParseNaturalLanguage}>
                    🧠 Parse with AI
                </button>
                {parsingStatus && <p className='parsing-status'>{parsingStatus}</p>}
            </div>

            <div className="form-divider">
                <span>Or fill manually</span>
            </div>
            <div className="input-control">
                <input
                    type="text"
                    value={title}
                    placeholder="Expense Title"
                    onChange={handleInput('title')}
                />
            </div>
            <div className="input-control">
                <input
                    type="number"
                    value={amount}
                    placeholder="Expense Amount"
                    onChange={handleInput('amount')}
                />
            </div>
            <div className="input-control">
                <DatePicker
                    id='date'
                    placeholderText='Enter date'
                    selected={date}
                    dateFormat="dd/MM/yyyy"
                    onChange={(date) => setInputState({...inputState, date: date})}
                />
            </div>
            <div className="selects input-control">
                <select required value={category} name="category" id="category" onChange={handleInput('category')}>
                    <option value="" disabled>Select Option</option>
                    <option value="Food & Drink">Food & Drink</option>
                    <option value="Coffee">Coffee</option>
                    <option value="Dining">Dining</option>
                    <option value="Groceries">Groceries</option>
                    <option value="Health">Health</option>
                    <option value="Subscriptions">Subscriptions</option>
                    <option value="Clothing">Clothing</option>
                    <option value="Travelling">Travelling</option>
                    <option value="Education">Education</option>
                    <option value="Other">Other</option>
                </select>
                <button type="button" className="ai-btn" onClick={handleAutoCategorize}>Auto categorize</button>
            </div>
            {aiStatus && <p className='ai-status'>{aiStatus}</p>}
            {aiReason && <p className='ai-reason'>AI says: {aiReason}</p>}
            <div className="input-control">
                <textarea name="description" value={description} placeholder='Add A Reference' id="description"
                          cols="30" rows="4" onChange={handleInput('description')}></textarea>
            </div>
            <div className="submit-btn">
                <Button
                    name={'Add Expense'}
                    icon={plus}
                    bPad={'.8rem 1.6rem'}
                    bRad={'30px'}
                    bg={'var(--color-accent)'}
                    color={'#fff'}
                />
            </div>
        </ExpenseFormStyled>
    )
}

const ExpenseFormStyled = styled.form`
    display: flex;
    flex-direction: column;
    gap: 2rem;

    .natural-language-section {
        background: rgba(34, 34, 96, 0.05);
        border-radius: 10px;
        padding: 1.5rem;
        border: 1px solid rgba(34, 34, 96, 0.1);

        h3 {
            margin: 0 0 1rem 0;
            color: rgba(34, 34, 96, 0.9);
            font-size: 1.1rem;
        }

        .parse-btn {
            cursor: pointer;
            border: 2px solid #fff;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: #fff;
            border-radius: 30px;
            padding: .75rem 1.5rem;
            white-space: nowrap;
            font-weight: 500;
            transition: all 0.3s ease;

            &:hover {
                transform: translateY(-2px);
                box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
            }
        }

        .parsing-status {
            font-size: .95rem;
            margin: 0.5rem 0 0 0;
            font-weight: 500;
        }
    }

    .form-divider {
        text-align: center;
        position: relative;
        margin: 1rem 0;

        span {
            background: #FCF6F9;
            padding: 0 1rem;
            color: rgba(34, 34, 96, 0.6);
            font-size: 0.9rem;
        }

        &::before {
            content: '';
            position: absolute;
            top: 50%;
            left: 0;
            right: 0;
            height: 1px;
            background: rgba(34, 34, 96, 0.1);
        }
    }

    input, textarea, select, button {
        font-family: inherit;
        font-size: inherit;
        outline: none;
        padding: .5rem 1rem;
        border-radius: 5px;
        border: 2px solid #fff;
        background: transparent;
        resize: none;
        box-shadow: 0px 1px 15px rgba(0, 0, 0, 0.06);
        color: rgba(34, 34, 96, 0.9);

        &::placeholder {
            color: rgba(34, 34, 96, 0.4);
        }
    }

    .input-control {
        input {
            width: 100%;
        }
    }

    .selects {
        display: flex;
        gap: 1rem;
        justify-content: space-between;
        align-items: center;

        select {
            color: rgba(34, 34, 96, 0.4);
            min-width: 180px;

            &:focus, &:active {
                color: rgba(34, 34, 96, 1);
            }
        }

        .ai-btn {
            cursor: pointer;
            border: 2px solid #fff;
            background: var(--color-accent);
            color: #fff;
            border-radius: 30px;
            padding: .75rem 1rem;
            white-space: nowrap;
        }
    }

    .ai-status,
    .ai-reason {
        font-size: .95rem;
        color: rgba(34, 34, 96, 0.8);
        margin: 0;
    }

    .ai-reason {
        font-style: italic;
    }

    .submit-btn {
        button {
            box-shadow: 0px 1px 15px rgba(0, 0, 0, 0.06);

            &:hover {
                background: var(--color-delete) !important;
            }
        }
    }
`;

export default ExpenseForm