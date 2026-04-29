import styled from "styled-components";

export const MainLayout=styled.div`
    padding: 2rem;
    height: 100%;
    display: flex;
    gap: 2rem;
    min-width: 0;
    align-items: flex-start;
    justify-content: flex-start;
    flex-wrap: wrap;

    @media screen and (max-width: 900px) {
        flex-direction: column;
        padding: 1rem;
        gap: 1rem;
        align-items: stretch;
        height: auto;
    }
`;

export const InnerLayout = styled.div`
    padding: 2rem 1.5rem;
    width: 100%;
    min-width: 0;
    
    @media screen and (max-width: 900px) {
        padding: 1rem;
    }
`