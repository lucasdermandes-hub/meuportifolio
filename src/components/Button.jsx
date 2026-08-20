import styled from "styled-components"

const Button = ({ children = "Hover me", onClick }) => {
  return (
    <StyledWrapper>
      <button className="button button-item" onClick={onClick}>
        <span className="button-bg">
          <span className="button-bg-layers">
            <span className="button-bg-layer button-bg-layer-1 -purple" />
            <span className="button-bg-layer button-bg-layer-2 -turquoise" />
            <span className="button-bg-layer button-bg-layer-3 -yellow" />
          </span>
        </span>

        <span className="button-inner">
          <span className="button-inner-static">
            {children}
          </span>

          <span className="button-inner-hover">
            {children}
          </span>
        </span>
      </button>
    </StyledWrapper>
  )
}

const StyledWrapper = styled.div`
  .button {
    position: relative;
    display: inline-flex !important;

    width: 120px !important;
    height: 2.5rem !important;

    align-items: center;
    justify-content: center;

    box-sizing: border-box;

    border: none;
    border-radius: 9999px;

    padding: 0 !important;
    margin: 0;

    font-family: "Segoe UI", sans-serif;
    font-size: 1rem !important;
    font-weight: 640;

    color: #1d1d1f;

    letter-spacing: -0.03em;

    background: transparent;

    cursor: pointer;
  }

  .button-item {
    background-color: transparent;
  }

  .button-item .button-bg {
    border-color: rgb(255, 208, 116);
    background-color: rgb(255, 208, 116);
  }

  .button-inner,
  .button-inner-hover,
  .button-inner-static {
    pointer-events: none;
    display: block;
  }

  .button-inner {
    position: relative;
    z-index: 2;
  }

  .button-inner-static {
    transform: translateY(0);
  }

  .button-inner-hover {
    position: absolute;
    top: 0;
    left: 0;

    opacity: 0;

    transform: translateY(70%);
  }

  /* Fundo */

  .button-bg {
    overflow: hidden;

    border-radius: 9999px;

    position: absolute;

    top: 0;
    left: 0;

    width: 100%;
    height: 100%;

    transform: scale(1);

    transition:
      transform 1.8s cubic-bezier(0.19, 1, 0.22, 1);
  }

  .button-bg,
  .button-bg-layer,
  .button-bg-layers {
    display: block;
  }

  .button-bg-layers {
    position: absolute;

    left: 50%;

    transform: translateX(-50%);

    top: -60%;

    aspect-ratio: 1 / 1;

    width: max(200%, 10rem);
  }

  .button-bg-layer {
    border-radius: 9999px;

    position: absolute;

    top: 0;
    left: 0;

    width: 100%;
    height: 100%;

    transform: scale(0);
  }

  .button-bg-layer.-purple {
    background-color: rgb(163, 116, 255);
  }

  .button-bg-layer.-turquoise {
    background-color: rgb(23, 241, 209);
  }

  .button-bg-layer.-yellow {
    background-color: rgb(255, 208, 116);
  }

  /* Hover do texto */

  .button:hover .button-inner-static {
    opacity: 0;

    transform: translateY(-70%);

    transition:
      transform 1.4s cubic-bezier(0.19, 1, 0.22, 1),
      opacity 0.3s linear;
  }

  .button:hover .button-inner-hover {
    opacity: 1;

    transform: translateY(0);

    transition:
      transform 1.4s cubic-bezier(0.19, 1, 0.22, 1),
      opacity 1.4s cubic-bezier(0.19, 1, 0.22, 1);
  }

  /* Hover das cores */

  .button:hover .button-bg-layer {
    transition:
      transform 1.3s cubic-bezier(0.19, 1, 0.22, 1),
      opacity 0.3s linear;
  }

  .button:hover .button-bg-layer-1 {
    transform: scale(1);
  }

  .button:hover .button-bg-layer-2 {
    transition-delay: 0.1s;
    transform: scale(1);
  }

  .button:hover .button-bg-layer-3 {
    transition-delay: 0.2s;
    transform: scale(1);
  }
`

export default Button