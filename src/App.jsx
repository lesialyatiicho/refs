import { useEffect, useRef, useState } from "react";
import "./App.css";

function Block({ title, children }) {
    return (
        <div className="block">
            <h2>{title}</h2>
            {children}
        </div>
    );
}

export default function App() {
    return (
        <div className="page">
            <h1>useRef tasks</h1>

            <div className="grid">
                <Task1 />
                <Task2 />
                <Task3 />
                <Task4 />
                <Task5 />
                <Task6 />
                <Task7 />
                <Task8 />
                <Task9 />
                <Task10 />
            </div>
        </div>
    );
}

function Task1() {
    const inputRef = useRef(null);

    return (
        <Block title="1) Focus input">
            <div className="row">
                <input ref={inputRef} className="input" placeholder="Click button to focus" />
                <button className="btn" onClick={() => inputRef.current?.focus()}>
                    Focus
                </button>
            </div>
        </Block>
    );
}

function Task2() {
    const textRef = useRef(null);

    const changeColor = () => {
        if (!textRef.current) return;
        const c = textRef.current.style.color;
        textRef.current.style.color = c === "red" ? "black" : "red";
    };

    return (
        <Block title="2) Change text color">
            <p ref={textRef} className="text">
                This text changes color
            </p>
            <button className="btn" onClick={changeColor}>
                Change color
            </button>
        </Block>
    );
}

function Task3() {
    const taRef = useRef(null);
    const [value, setValue] = useState("");

    useEffect(() => {
        if (!taRef.current) return;
        taRef.current.style.height = "auto";
        taRef.current.style.height = taRef.current.scrollHeight + "px";
    }, [value]);

    return (
        <Block title="3) Auto-grow textarea">
      <textarea
          ref={taRef}
          className="textarea"
          rows={1}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Type here..."
      />
        </Block>
    );
}

function Task4() {
    const boxRef = useRef(null);
    const xRef = useRef(0);

    const move = () => {
        xRef.current += 50;
        if (boxRef.current) boxRef.current.style.transform = `translateX(${xRef.current}px)`;
    };

    return (
        <Block title="4) Move element right">
            <div className="moveArea">
                <div ref={boxRef} className="box" />
            </div>
            <button className="btn" onClick={move}>
                Move +50px
            </button>
        </Block>
    );
}

function Task5() {
    const toggleRef = useRef(null);
    const [stateText, setStateText] = useState("");

    const showState = () => {
        setStateText(toggleRef.current?.checked ? "ON" : "OFF");
    };

    return (
        <Block title="5) Toggle state">
            <label className="row">
                <input ref={toggleRef} type="checkbox" />
                Toggle
            </label>
            <button className="btn" onClick={showState}>
                Show state
            </button>
            <div className="small">{stateText}</div>
        </Block>
    );
}

function Task6() {
    const [value, setValue] = useState("");
    const prevRef = useRef("");

    const onChange = (e) => {
        prevRef.current = value;
        setValue(e.target.value);
    };

    return (
        <Block title="6) Current and previous value">
            <input className="input" value={value} onChange={onChange} placeholder="Type..." />
            <div className="small">Current: {value || "-"}</div>
            <div className="small">Previous: {prevRef.current || "-"}</div>
        </Block>
    );
}

function Task7() {
    const firstRef = useRef(null);

    const scrollToFirst = () => {
        firstRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    return (
        <Block title="7) Scroll to element">
            <button className="btn" onClick={scrollToFirst}>
                Scroll to first
            </button>
            <div className="list">
                <div ref={firstRef} className="item first">
                    First item
                </div>
                {Array.from({ length: 15 }).map((_, i) => (
                    <div className="item" key={i}>
                        Item {i + 2}
                    </div>
                ))}
            </div>
        </Block>
    );
}

function Task8() {
    const inputRef = useRef(null);
    const [len, setLen] = useState(0);

    const onInput = () => {
        setLen(inputRef.current?.value.length ?? 0);
    };

    return (
        <Block title="8) Live length">
            <input
                ref={inputRef}
                className="input"
                onInput={onInput}
                placeholder="Type..."
            />
            <div className="small">Length: {len}</div>
        </Block>
    );
}

function Task9() {
    const boxRef = useRef(null);

    const handleEnter = () => {
        if (boxRef.current) {
            boxRef.current.style.backgroundColor = "#cfe8ff";
        }
    };

    const handleLeave = () => {
        if (boxRef.current) {
            boxRef.current.style.backgroundColor = "#eee";
        }
    };

    return (
        <Block title="9) Hover background">
            <div
                ref={boxRef}
                className="hover"
                onMouseEnter={handleEnter}
                onMouseLeave={handleLeave}
            >
                Hover me
            </div>
        </Block>
    );
}


function Task10() {
    const btnRef = useRef(null);

    const changeText = () => {
        if (!btnRef.current) return;
        btnRef.current.textContent =
            btnRef.current.textContent === "Click me" ? "Clicked" : "Click me";
    };

    return (
        <Block title="10) Button text without state">
            <button ref={btnRef} className="btn" onClick={changeText}>
                Click me
            </button>
        </Block>
    );
}
