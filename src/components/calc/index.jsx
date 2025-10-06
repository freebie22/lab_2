"use client";

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

const COCOMO_COEFS = {
  organic: {
    A: 2.4,
    B: 1.05,
    C: 2.5,
    D: 0.38,
  },
  semi_independent: {
    A: 3.0,
    B: 1.12,
    C: 2.5,
    D: 0.35,
  },
  embedded: {
    A: 3.6,
    B: 1.2,
    C: 2.5,
    D: 0.32,
  },
};

const Calculator = () => {
  const [numberOfLines, setNumberOfLines] = useState(null);
  const [projectType, setProjectType] = useState(null);

  const [result, setResult] = useState(() => ({
    laboriousness: null,
    duration: null,
    devs: null,
    productivity: null,
  }));

  const calculateResult = () => {
    let [PM, TM, SS, P] = [0, 0, 0, 0];

    console.log(projectType);

    PM =
      COCOMO_COEFS[projectType]?.A *
      Math.pow(numberOfLines, COCOMO_COEFS[projectType]?.B);
    TM =
      COCOMO_COEFS?.[projectType]?.C *
      Math.pow(PM, COCOMO_COEFS[projectType]?.D);

    SS = PM / TM;
    P = numberOfLines / PM;

    setResult(() => ({
      laboriousness: PM.toFixed(2),
      duration: TM.toFixed(2),
      devs: SS.toFixed(2),
      productivity: P.toFixed(2),
    }));
  };

  const clearResult = () => {
    setResult(() => ({
      laboriousness: null,
      duration: null,
      devs: null,
      productivity: null,
    }));
  };

  return (
    <div className="container px-5 py-10 mx-auto">
      <div className="flex justify-center">
        <Label className={"text-2xl"}>
          {" "}
          Калькулятор для розрахунку трудоємності
        </Label>
      </div>

      <div className="flex justify-center mt-8 gap-24">
        <div className="flex flex-col mt-8">
          <Label className={"pb-5"}>Тип проекту</Label>
          <Select onValueChange={(value) => setProjectType(value)}>
            <SelectTrigger className={"w-[210px] mb-5 "}>
              <SelectValue placeholder="Оберіть тип проекту" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem key="organic" value="organic">
                Органічний
              </SelectItem>
              <SelectItem key="semi_independent" value="semi_independent">
                Напівнезалежний
              </SelectItem>
              <SelectItem key="embedded" value="embedded">
                Вбудований
              </SelectItem>
            </SelectContent>
          </Select>
          <Label className={"py-4"}>Кількість рядків коду (тисяч)</Label>
          <Input
            className={
              "w-[210px] [&::-webkit-inner-spin-button]:appearance-none cursor-pointer mb-3"
            }
            type="number"
            onChange={(event) => setNumberOfLines(event.target.value)}
            placeholder="Ввеідть кількість рядків коду"
          />
          <Button
            onClick={() => calculateResult()}
            variant={"outline"}
            className={"w-[210px] mt-5 cursor-pointer"}
            type="button"
          >
            Розрахувати
          </Button>
          {result.laboriousness !== null && (
            <Button
              onClick={() => clearResult()}
              variant={"destructive"}
              className={"w-[210px] mt-5 cursor-pointer "}
              type="button"
            >
              Очистити результат
            </Button>
          )}
        </div>
        <div className="mt-16">
          <Label className={"py-4"}>
            Трудоємність:{" "}
            <span className="underline">{result.laboriousness}</span>
          </Label>
          <Label className={"py-4"}>
            Тривалість: <span className="underline">{result.duration}</span>
          </Label>
          <Label className={"py-4"}>
            Розробників: <span className="underline">{result.devs}</span>
          </Label>
          <Label className={"py-4"}>
            Продуктивність:{" "}
            <span className="underline">{result.productivity}</span>
          </Label>
        </div>
      </div>
    </div>
  );
};

export default Calculator;
