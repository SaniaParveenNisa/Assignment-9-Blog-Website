import styled from 'styled-components'

export const AppShell = styled.div`

  min-height: 100vh;

  background:
    radial-gradient(
      ellipse at 12% 4%,
      rgba(218,194,255,.55),
      transparent 34rem
    ),
    radial-gradient(
      ellipse at 95% 85%,
      rgba(255,194,95,.22),
      transparent 28rem
    ),
    #faf7ff;

`

export const Page = styled.main`

  width: min(1120px, calc(100% - 40px));

  margin: 0 auto;

  padding: 34px 0 70px;

  @media (max-width: 600px) {

    width: min(100% - 26px, 1120px);

    padding-top: 22px;

  }

`

export const Surface = styled.section`

  position: relative;

  overflow: hidden;

  background: rgba(255,255,255,.88);

  border: 1px solid #e6dcf4;

  border-radius: 24px;

  box-shadow:
    0 14px 35px rgba(51,25,105,.09);

`

export const GradientButton = styled.button`

  border: 0;

  border-radius: 13px;

  padding: 12px 20px;

  color: white;

  font-weight: 700;

  background:
    linear-gradient(
      105deg,
      #ffad12,
      #f47b16 48%,
      #5423a5
    );

  box-shadow:
    0 7px 16px rgba(116,54,173,.2);

  transition: transform .2s, filter .2s;

  &:hover {
    transform: translateY(-2px);
    filter: brightness(1.04);
  }

  &:disabled {
    opacity: .6;
    cursor: not-allowed;
    transform: none;
  }

`

export const OutlineButton = styled.button`

  border: 1px solid #8060b8;

  background: white;

  color: #44218a;

  border-radius: 12px;

  padding: 11px 18px;

  font-weight: 700;

  &:hover {
    background: #f5efff;
  }

`