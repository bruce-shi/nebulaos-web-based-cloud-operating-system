import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
export default function CalculatorApp() {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');
  const [shouldReset, setShouldReset] = useState(false);
  const handleNumber = (num: string) => {
    if (display === '0' || shouldReset) {
      setDisplay(num);
      setShouldReset(false);
    } else {
      setDisplay(display + num);
    }
  };
  const handleOperator = (op: string) => {
    setEquation(display + ' ' + op + ' ');
    setShouldReset(true);
  };
  const calculate = () => {
    try {
      const result = eval(equation + display);
      setDisplay(String(result));
      setEquation('');
      setShouldReset(true);
    } catch (e) {
      setDisplay('Error');
    }
  };
  const clear = () => {
    setDisplay('0');
    setEquation('');
  };
  const tokens = [
    '7', '8', '9', '/',
    '4', '5', '6', '*',
    '1', '2', '3', '-',
    '0', '.', '=', '+'
  ];
  return (
    <div className="p-4 h-full flex flex-col gap-4 bg-background/50">
      <div className="bg-black/20 p-4 rounded-lg border border-white/5 text-right flex flex-col justify-end min-h-[80px]">
        <div className="text-xs text-muted-foreground h-4">{equation}</div>
        <div className="text-2xl font-bold truncate">{display}</div>
      </div>
      <div className="grid grid-cols-4 gap-2 flex-1">
        <Button onClick={clear} variant="outline" className="col-span-4 bg-white/5 border-white/10">Clear</Button>
        {tokens.map((token) => (
          <Button
            key={token}
            variant={isNaN(Number(token)) && token !== '.' ? 'default' : 'secondary'}
            className={cn(
              "h-full text-lg",
              token === '=' ? "bg-blue-600 hover:bg-blue-500" : "bg-white/5 border-white/10"
            )}
            onClick={() => {
              if (token === '=') calculate();
              else if (['/', '*', '-', '+'].includes(token)) handleOperator(token);
              else handleNumber(token);
            }}
          >
            {token === '*' ? '×' : token === '/' ? '÷' : token}
          </Button>
        ))}
      </div>
    </div>
  );
}