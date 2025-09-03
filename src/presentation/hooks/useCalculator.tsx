import { useEffect, useRef, useState } from 'react';

enum Operator {
  add,
  subtract,
  multiply,
  divide,
}

export const useCalculator = () => {
  const [number, setNumber] = useState('0');
  const [previewNumber, setPreviewNumber] = useState('');
  const [validate, setValidate] = useState(false);
  const [signLastOperator, setSignLastOperator] = useState('');
  const [result, setResult] = useState('');

  const lastOperator = useRef<Operator>(null);

  useEffect(() => {
    calculateResult(true);
  }, [number]);

  const buildNumber = (numberString: string) => {
    if (previewNumber === '') setResult('');
    if (validate) {
      setValidate(false);
      if (numberString === '.') {
        return setNumber('0.');
      }
      return setNumber(numberString);
    }

    if (number.includes('.') && numberString === '.') return;

    if (number.startsWith('0') || number.startsWith('-0')) {
      //Punto Decimal
      if (numberString === '.') {
        return setNumber(number + numberString);
      }

      //Evaluar si es otro cero y no hay punto
      if (!number.includes('.') && numberString === '0') return;

      //Evaluar si es diferente de cero, no hay punto y es el primer numero
      if (
        numberString !== '0' &&
        !number.startsWith('-0') &&
        !number.includes('.')
      ) {
        return setNumber(numberString);
      }

      if (number.startsWith('-0')) {
        const newNumber = number.slice(0, -1);
        return setNumber(newNumber + numberString);
      }
    }
    setNumber(number + numberString);
  };

  const clear = () => {
    setNumber('0');
    setPreviewNumber('');
    setSignLastOperator('');
    setResult('');
    lastOperator.current = null;
  };

  const deleteLastDigit = () => {
    const newNumber = number.slice(0, -1);
    const newPrevNumber = previewNumber.slice(0, -1);
    if (
      (newNumber === '' || newNumber === '-') &&
      signLastOperator === '' &&
      newPrevNumber === ''
    ) {
      return setNumber('0');
    }

    if (signLastOperator !== '' && newNumber === '') {
      if (number !== '0') {
        return setNumber('0');
      }
      if (number === '0') {
        return setSignLastOperator('');
      }
    }

    if (previewNumber !== '' && signLastOperator === '' && number === '0') {
      return setNumber(newPrevNumber), setPreviewNumber('');
    }

    setNumber(newNumber);
  };

  const toggleSign = () => {
    return number.startsWith('-')
      ? setNumber(number.slice(1))
      : setNumber('-' + number);
  };

  const setLastNumber = () => {
    if (number.endsWith('.')) {
      setPreviewNumber(number.slice(0, 1));
    } else {
      setPreviewNumber(number);
    }
    setNumber('0');
  };

  const divideOperation = () => {
    setLastNumber();
    lastOperator.current = Operator.divide;
    setSignLastOperator('/');
    if (result !== '') setPreviewNumber(result);
  };
  const multiplyOperation = () => {
    setLastNumber();
    lastOperator.current = Operator.multiply;
    setSignLastOperator('x');
    if (result !== '') setPreviewNumber(result);
  };
  const subtractOperation = () => {
    setLastNumber();
    lastOperator.current = Operator.subtract;
    setSignLastOperator('-');
    if (result !== '') setPreviewNumber(result);
  };
  const addOperation = () => {
    setLastNumber();
    lastOperator.current = Operator.add;
    setSignLastOperator('+');
    if (result !== '') setPreviewNumber(result);
  };

  const calculateResult = (fromBuild = false) => {
    if (
      (lastOperator.current === null ||
        lastOperator.current === undefined ||
        !lastOperator) ||
      number === '0' || previewNumber === '' 
    )
      return;
    const num1 = Number(number);
    const num2 = Number(previewNumber);

    switch (lastOperator.current) {
      case Operator.add:
        setResult(`${num1 + num2}`);
        break;
      case Operator.subtract:
        setResult(`${num2 - num1}`);
        break;
      case Operator.multiply:
        setResult(`${num1 * num2}`);
        break;
      case Operator.divide:
        setResult(`${num2 / num1}`);
        break;
      default:
        throw new Error('Operation not available');
    }

    if (fromBuild) {
    } else {
      setPreviewNumber('');
      lastOperator.current = null;
      setValidate(true);
      setSignLastOperator('');
      setNumber('0');
    }
  };

  return {
    //Properties
    number,
    previewNumber,
    signLastOperator,
    result,
    //Methods
    buildNumber,
    clear,
    deleteLastDigit,
    toggleSign,
    divideOperation,
    multiplyOperation,
    subtractOperation,
    addOperation,
    calculateResult,
  };
};
