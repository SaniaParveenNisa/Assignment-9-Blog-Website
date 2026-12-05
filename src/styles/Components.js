
import styled from 'styled-components'

// ==========================================
// 1. HEADER
// ==========================================

export const HeaderBar = styled.header`

  min-height: 70px;

  background:
    linear-gradient(
      100deg,
      #271052,
      #49218a 65%,
      #35146e
    );

  color: white;

  display: flex;

  align-items: center;

  justify-content: space-between;

  padding: 0 max(4.5%, calc((100% - 1120px)/2));

  box-shadow: 0 5px 18px #31135a25;

  position: sticky;

  top: 0;

  z-index: 20;

  gap: 15px;

  @media(max-width: 520px) {

    padding: 0 12px;

    min-height: 64px;

  }

`

// ==========================================
// 2. BRAND
// ==========================================

export const Brand = styled.div`

  display: flex;

  align-items: center;

  gap: 10px;

  font: 800 20px 'Poppins', sans-serif;

  white-space: nowrap;

  span {
    color: #ffbd3e;
  }

  svg {
    color: #ffbd3e;
    font-size: 29px;
  }

  @media(max-width: 520px) {

    font-size: 16px;

    gap: 6px;

    svg {
      font-size: 23px;
    }

  }

`

// ==========================================
// 3. NAVIGATION
// ==========================================

export const Nav = styled.nav`

  display: flex;

  align-items: center;

  gap: 26px;

  font-weight: 600;

  font-size: 14px;

  white-space: nowrap;

  a {
    transition: color .2s;
  }

  a:hover {
    color: #ffc45a;
  }

  @media(max-width: 760px) {

    gap: 15px;

    font-size: 13px;

  }

  @media(max-width: 600px) {

    gap: 10px;

    font-size: 12px;

  }

`

// ==========================================
// 4. NAVBAR SEARCH
// ==========================================

export const SearchBox = styled.form`

  display: flex;

  align-items: center;

  gap: 8px;

  padding: 5px 7px 5px 15px;

  border-radius: 30px;

  background: rgba(255,255,255,.16);

  border: 1px solid rgba(255,255,255,.17);

  input {

    min-width: 0;

    width: 145px;

    border: 0;

    outline: 0;

    background: transparent;

    color: white;

  }

  input::placeholder {
    color: #eee5ff;
  }

  button {

    flex-shrink: 0;

    border: 0;

    border-radius: 50%;

    width: 30px;

    height: 30px;

    background: #ffffff24;

    color: white;

    display: grid;

    place-items: center;

  }

  button:hover {
    background: #ffffff40;
  }

  @media(max-width: 760px) {

    input {
      width: 90px;
    }

  }

  @media(max-width: 520px) {

    input {
      display: none;
    }

    padding: 4px;

  }

`

// ==========================================
// 5. HERO SECTION
// ==========================================

export const Hero = styled.section`

  min-height: 190px;

  padding: 34px 42px;

  display: flex;

  align-items: center;

  justify-content: space-between;

  gap: 15px;

  background:
    linear-gradient(
      110deg,
      #f0e5ff,
      #fff8f3 62%,
      #ffb52c
    );

  position: relative;

  overflow: hidden;

  h1 {

    font: 800 clamp(28px,4vw,39px)/1.14
      'Poppins', sans-serif;

    margin: 0 0 12px;

    color: #27105f;

  }

  h1 span {
    color: #f36d25;
  }

  p {

    margin: 0;

    color: #30205d;

    font-size: 14px;

  }

  .hero-art {

    font-size: 110px;

    filter: drop-shadow(0 12px 10px #4b238633);

    margin-right: 6%;

    color: #6136aa;

  }

  @media(max-width: 650px) {

    padding: 28px 22px;

    min-height: 170px;

    .hero-art {

      font-size: 65px;

      margin: 0;

    }

  }

  @media(max-width: 430px) {

    padding: 25px 18px;

    .hero-art {
      display: none;
    }

  }

`

// ==========================================
// 6. HOMEPAGE SEARCH
// ==========================================

export const SearchStrip = styled.form`

  display: flex;

  max-width: 500px;

  width: 100%;

  margin: 22px auto 25px;

  border: 1px solid #d9cce9;

  border-radius: 14px;

  background: white;

  padding: 4px 5px 4px 15px;

  box-shadow: 0 5px 15px #40206a0b;

  input {

    flex: 1;

    min-width: 0;

    border: 0;

    outline: 0;

    color: #2b1a59;

    background: transparent;

    padding: 8px 0;

  }

  input::placeholder {
    color: #8b7c9e;
  }

  button {

    flex-shrink: 0;

    width: 39px;

    height: 39px;

    border: 0;

    border-radius: 11px;

    color: white;

    background:
      linear-gradient(135deg,#ff9f15,#5927ac);

    cursor: pointer;

  }

  button:hover {
    filter: brightness(1.08);
  }

`

// ==========================================
// 7. BLOG GRID
// ==========================================

export const BlogGrid = styled.div`

  display: grid;

  grid-template-columns:
    repeat(2, minmax(0, 1fr));

  gap: 20px;

  @media(max-width: 650px) {

    grid-template-columns: 1fr;

  }

`

// ==========================================
// 8. BLOG CARD
// ==========================================

export const BlogCard = styled.article`

  background: #fff;

  border: 1px solid #e6dcef;

  border-radius: 17px;

  overflow: hidden;

  box-shadow: 0 5px 15px #32165c12;

  transition:
    transform .2s,
    box-shadow .2s;

  &:hover {

    transform: translateY(-3px);

    box-shadow: 0 12px 24px #32165c19;

  }

  .cover {

    width: 100%;

    height: 155px;

    object-fit: cover;

    background: #eee5fa;

  }

  .body {

    padding: 14px 16px 12px;

  }

  .category {

    display: inline-block;

    background: #6936bb;

    color: white;

    border-radius: 20px;

    padding: 5px 11px;

    font-size: 11px;

    font-weight: 700;

    margin-bottom: 10px;

  }

  h3 {

    font: 700 17px/1.35 'Poppins', sans-serif;

    margin: 0 0 8px;

    color: #21134f;

  }

  p {

    margin: 0;

    font-size: 13px;

    line-height: 1.55;

    color: #53476c;

    min-height: 40px;

  }

  .meta {

    display: flex;

    align-items: center;

    justify-content: space-between;

    gap: 8px;

    margin-top: 14px;

    font-size: 11px;

    color: #3c286c;

    flex-wrap: wrap;

  }

  .actions {

    display: flex;

    gap: 7px;

  }

  .actions button {

    border: 0;

    border-radius: 8px;

    width: 29px;

    height: 29px;

    color: white;

    background: #6534ad;

    display: grid;

    place-items: center;

    cursor: pointer;

  }

  .actions button:hover {
    filter: brightness(1.15);
  }

  .actions button.delete {
    background: #ff9b1b;
  }

`

// ==========================================
// 9. ADD / EDIT FORM CONTAINER
// ==========================================

export const FormSurface = styled.section`

  width: min(720px, 100%);

  margin: 0 auto;

  padding: 30px 36px 34px;

  border-radius: 26px;

  background: rgba(255,255,255,.92);

  border: 1px solid #e8def3;

  box-shadow: 0 15px 36px #37176b15;

  position: relative;

  overflow: hidden;

  &:before {

    content: '';

    position: absolute;

    width: 180px;

    height: 110px;

    right: -65px;

    top: -55px;

    background:
      linear-gradient(120deg,#ffb321,#ff7c19);

    border-radius: 50%;

    opacity: .9;

    pointer-events: none;

  }

  h1 {

    position: relative;

    margin: 0;

    font: 800 25px 'Poppins', sans-serif;

  }

  .subtitle {

    position: relative;

    margin: 4px 0 24px;

    font-size: 13px;

    color: #675a7c;

  }

  @media(max-width: 600px) {

    padding: 25px 18px;

  }

`

// ==========================================
// 10. FORM FIELDS
// ==========================================

export const Field = styled.label`

  display: block;

  margin: 0 0 16px;

  color: #241451;

  font-weight: 700;

  font-size: 13px;

  small {

    color: #7c6b94;

    font-weight: 500;

  }

  input,
  textarea {

    display: block;

    width: 100%;

    margin-top: 8px;

    border: 1px solid #d6c9e4;

    border-radius: 10px;

    padding: 12px 13px;

    outline: 0;

    color: #28184f;

    background: #fff;

    font-weight: 400;

  }

  input:focus,
  textarea:focus {

    border-color: #8152c1;

    box-shadow: 0 0 0 3px #8152c119;

  }

  textarea {

    min-height: 130px;

    resize: vertical;

    line-height: 1.55;

  }

`

// ==========================================
// 11. IMAGE UPLOAD
// ==========================================

export const UploadBox = styled.label`

  min-height: 100px;

  border: 1px dashed #b7a3d1;

  border-radius: 12px;

  display: flex;

  flex-direction: column;

  align-items: center;

  justify-content: center;

  gap: 6px;

  color: #5a319e;

  cursor: pointer;

  background: #fcfaff;

  transition:
    background .2s,
    border-color .2s;

  &:hover {

    background: #f5efff;

    border-color: #8052bd;

  }

  input {
    display: none;
  }

  span {

    font-size: 12px;

    color: #66577c;

  }

`

// ==========================================
// 12. FORM BUTTONS
// ==========================================

export const FormActions = styled.div`

  display: flex;

  gap: 12px;

  margin-top: 20px;

  & > * {
    flex: 1;
  }

  @media(max-width: 440px) {

    flex-direction: column-reverse;

  }

`

// ==========================================
// 13. LOADING / ERROR / EMPTY STATES
// ==========================================

export const StatePanel = styled.div`

  min-height: 300px;

  display: flex;

  flex-direction: column;

  align-items: center;

  justify-content: center;

  text-align: center;

  color: #29155e;

  padding: 35px 15px;

  .symbol {

    font-size: 64px;

    color: #8753ce;

    margin-bottom: 12px;

  }

  h2 {

    font: 700 21px 'Poppins', sans-serif;

    margin: 0 0 7px;

  }

  p {

    color: #675a7c;

    font-size: 13px;

    margin: 0 0 20px;

    max-width: 450px;

    line-height: 1.6;

  }

  @media(max-width: 500px) {

    min-height: 260px;

    .symbol {
      font-size: 52px;
    }

    h2 {
      font-size: 19px;
    }

  }

`
