import { useState, useMemo } from "react";
import { useForm } from "react-hook-form";
import { cn } from "./lib/utils";
import Aurora from "./components/Aurora";
import { Card, CardHeader, CardTitle } from "./components/ui/card";
import { Input } from "./components/ui/input";
import { Button } from "./components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./components/ui/select";
import { currencies } from "./lib/currencies";
import { FaCircleCheck, FaMoneyBillTransfer } from "react-icons/fa6";
import { BiSolidError } from "react-icons/bi";
import ShinyText from "./components/ShinyText";
import { MdChangeCircle } from "react-icons/md";

interface FormData {
  currencyFrom: string;
  currencyTo: string;
  valueFrom: number;
  valueTo: number;
}

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("USDC");
  const [convertClicked, setConvertClicked] = useState(false);
  const [spinning, setSpinning] = useState(false);

  // Get unique currencies from the array
  const uniqueCurrencies = useMemo(() => {
    const unique = Array.from(
      new Set(currencies.map((c) => c.currency)),
    ).sort();
    return unique;
  }, []);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitSuccessful },
  } = useForm<FormData>({
    defaultValues: {
      currencyFrom: "",
      currencyTo: "",
      valueFrom: 0,
      valueTo: 0,
    },
  });

  const triggerSpin = () => {
    setSpinning(true);
    setTimeout(() => {
      setFromCurrency(toCurrency);
      setToCurrency(fromCurrency);
      setSpinning(false);
      setValue("valueFrom", 0);
      setValue("valueTo", 0);
    }, 1000);
  };

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const initial = currencies.find((c) => c.currency === fromCurrency);
      const final = currencies.find((c) => c.currency === toCurrency);
      console.log(initial, final);
      const result = convertCurrency(
        data.valueFrom,
        initial?.price || 0, // Example: from currency rate
        final?.price || 0, // Example: to currency rate
      );
      data.valueTo = parseFloat(result.toFixed(2));
      setValue("valueTo", data.valueTo);
      console.log("Form Data:", data);
    } finally {
      setIsLoading(false);
    }
  };

  const convertCurrency = (
    amount: number,
    fromRate: number,
    toRate: number,
  ) => {
    console.log("Converting currency:", amount, fromRate, toRate);
    console.log((amount / fromRate) * toRate);
    return (amount / fromRate) * toRate;
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#0f0f1e]">
      {/* Aurora Background */}
      <div className="absolute inset-0 z-0">
        <Aurora
          colorStops={["#5227FF", "#7cff67", "#5227FF"]}
          amplitude={1}
          blend={0.5}
        />
      </div>

      {/* Form Container - Positioned over Aurora */}
      <div className="relative z-10 flex min-h-screen items-center justify-center">
        <div className="w-full max-w-xl animate-in fade-in slide-in-from-bottom-4 duration-1000 space-y-4 max-md:px-6">
          <Card className="relative border-white/20 bg-transparent backdrop-blur-md">
            <CardHeader className="px-5 py-2">
              <div className="flex justify-center items-center gap-5">
                <FaMoneyBillTransfer
                  size={40}
                  color="white"
                  className="hidden md:block"
                />
                <FaMoneyBillTransfer
                  size={70}
                  color="white"
                  className="block md:hidden ml-4 animate-pulse"
                />
                <CardTitle className="text-3xl font-semibold tracking-tight text-white ml-5">
                  <ShinyText
                    text="Converter Companion"
                    speed={2}
                    delay={0}
                    color="#b5b5b5"
                    shineColor="#ffffff"
                    spread={120}
                    direction="left"
                    yoyo={false}
                    pauseOnHover={false}
                    disabled={false}
                  />
                </CardTitle>
              </div>
            </CardHeader>
          </Card>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-6"
          >
            <div className="flex flex-col">
              <div className="flex flex-col gap-2">
                <div className="flex items-center h-12">
                  <Select
                    value={fromCurrency}
                    onValueChange={setFromCurrency}
                    disabled={isLoading}
                  >
                    <SelectTrigger className="bg-transparent w-[110px] border-[1px] border-white/20 text-white rounded-b-none rounded-r-none">
                      <SelectValue
                        placeholder="Select currency"
                        onSelect={() => setValue("currencyFrom", fromCurrency)}
                      />
                    </SelectTrigger>
                    <SelectContent className="max-h-[300px] border-white/20 bg-transparent backdrop-blur-md">
                      {uniqueCurrencies.map((currency) => (
                        <SelectItem
                          key={currency}
                          value={currency}
                          className="text-white focus:bg-white/10 focus:text-white"
                        >
                          {currency}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Input
                    type="text"
                    placeholder={
                      errors.valueFrom
                        ? "You haven't entered an amount"
                        : "Enter amount"
                    }
                    className={cn(
                      "flex-1 h-full border-white/20 border-b-none rounded-b-none rounded-l-none bg-white/5 text-white placeholder:text-slate-400/70 transition-all duration-300",
                      "hover:border-white/30 hover:bg-white/10",
                      "focus-visible:border-sky-400 focus-visible:bg-white/10 focus-visible:ring-[sky-400/20]",
                      "disabled:cursor-not-allowed disabled:opacity-60",
                      errors.valueFrom &&
                        "placeholder:text-red-400/40 border-red-400/50 bg-red-500/10 focus-visible:border-red-400 focus-visible:ring-red-400/20",
                    )}
                    {...register("valueFrom", {
                      required: "Amount is required",
                      validate: (value) => {
                        const num = parseFloat(value as unknown as string);
                        if (isNaN(num)) {
                          return "Must be a valid number";
                        }
                        if (num <= 0) {
                          return "Must be a positive number greater than 0";
                        }
                        return true;
                      },
                    })}
                    disabled={isLoading}
                  />
                </div>
              </div>
              <div className="absolute z-10">
                <MdChangeCircle
                  className={`relative top-8 left-80 md:left-139 hover:cursor-pointer ${spinning && "animate-spin"}`}
                  onClick={triggerSpin}
                  size={35}
                  color="white"
                />
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center w-full h-12">
                  <Select
                    value={toCurrency}
                    onValueChange={setToCurrency}
                    disabled={isLoading}
                  >
                    <SelectTrigger className="bg-transparent w-[110px] border-[1px] border-white/20 text-white rounded-t-none rounded-r-none ">
                      <SelectValue
                        placeholder="Select currency"
                        onSelect={() => setValue("currencyTo", toCurrency)}
                      />
                    </SelectTrigger>
                    <SelectContent className="max-h-[300px] border-white/20 text-white bg-transparent backdrop-blur-md">
                      {uniqueCurrencies.map((currency) => (
                        <SelectItem
                          key={currency}
                          value={currency}
                          className="text-white focus:bg-white/10 focus:text-white"
                        >
                          {currency}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Input
                    id="to"
                    type="text"
                    placeholder="Converted amount"
                    className={cn(
                      "flex-1 h-full border-white/20 bg-white/5 text-slate-200 rounded-t-none rounded-l-none placeholder:text-slate-500/70",
                      "disabled:cursor-not-allowed disabled:opacity-70",
                      errors.valueTo && "border-red-400/50 bg-red-500/10",
                    )}
                    {...register("valueTo")}
                    disabled
                  />
                </div>
              </div>
            </div>
            <div className="flex max-md:flex-col justify-center gap-10 max-md:gap-3 w-full">
              <Button
                type="submit"
                disabled={isLoading}
                onClick={() => setConvertClicked(true)}
                variant="ghost"
                className="text-black rounded-full bg-white font-bold text-lg px-10 py-7 w-1/3 max-md:w-full transition-all duration-300 relative"
              >
                <span
                  className={`transition-opacity duration-300 ${isLoading ? "opacity-0" : "opacity-100"}`}
                >
                  Convert
                </span>
                <span
                  className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${isLoading ? "opacity-100" : "opacity-0"}`}
                >
                  <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-black/40 border-t-black" />
                </span>
              </Button>
              <Button
                type="button"
                disabled={!(convertClicked && Object.keys(errors).length > 0)}
                onClick={() => {
                  // Only open WhatsApp when the button is showing the error state
                  if (convertClicked && Object.keys(errors).length > 0) {
                    const errorSummary = Object.entries(errors)
                      .map(
                        ([k, v]) => `${k}: ${(v as any).message || "Invalid"}`,
                      )
                      .join("; ");
                    const message = `I'm having issues with the currency converter. Errors: ${errorSummary}`;
                    const url = `https://wa.me/601119972732?text=${encodeURIComponent(message)}`;
                    window.open(url, "_blank");
                  }
                }}
                variant={
                  isSubmitSuccessful && convertClicked
                    ? "success"
                    : convertClicked && Object.keys(errors).length > 0
                      ? "destructive"
                      : "default"
                }
                className="text-white w-1/3 border-white text-lg rounded-full px-10 py-7 max-md:w-full transition-all duration-500"
              >
                {isSubmitSuccessful && convertClicked ? (
                  <>
                    <FaCircleCheck />
                    <p>Success</p>
                  </>
                ) : Object.keys(errors).length > 0 && convertClicked ? (
                  <>
                    <BiSolidError />
                    <p>Error</p>
                  </>
                ) : (
                  <>
                    <span className="block md:hidden">Click Above!</span>
                    <span className="hidden md:block">← Click</span>
                  </>
                )}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
