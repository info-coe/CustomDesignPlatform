import React, { useState, useRef } from "react";
import { Upload, Palette, Send, Edit3, Plus } from "lucide-react";

const CustomDesignPlatform = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [inspirationData, setInspirationData] = useState({
    type: "",
    files: [],
    description: "",
    imageUrl: "",
  });
  const [generatedMockups, setGeneratedMockups] = useState([]);
  const [selectedMockup, setSelectedMockup] = useState(null);
  const [selectedFabric, setSelectedFabric] = useState(null);
  const [selectedSilhouette, setSelectedSilhouette] = useState(null);
  const [pricing, setPricing] = useState(null);
  const [designElements, setDesignElements] = useState([]);
  const [selectedElement, setSelectedElement] = useState(null);
  const fileInputRef = useRef(null);

  // Mock data
  const fabrics = [
    {
      id: 1,
      name: "Cotton Canvas",
      price: 15,
      image: "https://www.cimmino.com/wp-content/uploads/2022/07/tele-di-cotone-1000x667.jpg",
      description: "Durable, natural fiber",
    },
    {
      id: 2,
      name: "Silk Chiffon",
      price: 35,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5tqPcs5vWOM3Xu4sHTk8aZLwClWEn-HVKIg&s",
      description: "Lightweight, flowing",
    },
    {
      id: 3,
      name: "Denim",
      price: 22,
      image: "https://www.thefactshop.com/wp-content/uploads/2016/11/denim-jeans-facts.webp",
      description: "Sturdy, casual",
    },
  ];

  const silhouettes = [
    {
      id: 1,
      name: "A-Line Dress",
      complexity: 2,
      image: "https://m.media-amazon.com/images/I/712cW8YfBVL._UY1100_.jpg",
      description: "Classic feminine silhouette",
    },
    {
      id: 2,
      name: "Straight Top",
      complexity: 1,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiXuIvxgT2HqWWreDSZwXChPxEUOlGmwYFZA&s",
      description: "Simple, versatile",
    },
    {
      id: 3,
      name: "Flared Skirt",
      complexity: 3,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbOwbdbeoylRfZ-aDUdoK13gfSenEttMWN5g&s",
      description: "Dramatic, flowing",
    },
  ];

  const vendors = [
    {
      id: 1,
      name: "Artisan Atelier",
      specialty: "Formal wear",
      baseFee: 50,
      location: "NYC",
    },
    {
      id: 2,
      name: "Local Craft Co",
      specialty: "Casual wear",
      baseFee: 30,
      location: "LA",
    },
    {
      id: 3,
      name: "Premium Tailors",
      specialty: "Luxury items",
      baseFee: 80,
      location: "SF",
    },
  ];

  const mockupTemplates = [
    "https://wforwoman.com/cdn/shop/files/W31221-124286.jpg?v=1753188910",
    "https://assets.myntassets.com/w_412,q_30,dpr_3,fl_progressive,f_webp/assets/images/27188780/2024/1/24/98f83af9-1643-408f-a15a-d76450e641bf1706103877092SELVIAWomensBlackPolyesterV-NeckKnittedDyedCausalCo-OrdsSet1.jpg",
    "https://styleunion.in/cdn/shop/files/NET00051BLACK_5_28e10d71-5604-49e6-8109-b8bf1201d824.jpg?v=1740662948&width=1200",
  ];

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        setInspirationData((prev) => ({
          ...prev,
          files: [...prev.files, { name: file.name, url: event.target.result }],
        }));
      };
      reader.readAsDataURL(file);
    });
  };

  const generateMockups = () => {
    setTimeout(() => {
      setGeneratedMockups(
        mockupTemplates.map((template, index) => ({
          id: index + 1,
          url: template,
          name: `Design Option ${index + 1}`,
        }))
      );
      setCurrentStep(2);
    }, 1000);
  };

  const selectMockup = (mockup) => {
    setSelectedMockup(mockup);
    setCurrentStep(3);
    setDesignElements([
      {
        id: 1,
        type: "text",
        content: "Custom Design",
        x: 50,
        y: 50,
        fontSize: 24,
        color: "#000000",
      },
    ]);
  };

  const addTextElement = () => {
    const newElement = {
      id: Date.now(),
      type: "text",
      content: "New Text",
      x: 100,
      y: 100,
      fontSize: 20,
      color: "#000000",
    };
    setDesignElements([...designElements, newElement]);
  };

  const updateElement = (id, updates) => {
    setDesignElements((elements) =>
      elements.map((el) => (el.id === id ? { ...el, ...updates } : el))
    );
  };

  const calculatePricing = () => {
    if (!selectedFabric || !selectedSilhouette) return;

    const materialCost = selectedFabric.price * 2;
    const laborCost = selectedSilhouette.complexity * 25;
    const suggestedVendor =
      vendors.find((v) =>
        v.specialty
          .toLowerCase()
          .includes(selectedSilhouette.name.toLowerCase().split(" ")[0])
      ) || vendors[0];
    const vendorFee = suggestedVendor.baseFee;

    const subtotal = materialCost + laborCost + vendorFee;
    const tax = subtotal * 0.08;
    const total = subtotal + tax;

    setPricing({
      materialCost,
      laborCost,
      vendorFee,
      subtotal,
      tax,
      total,
      vendor: suggestedVendor,
    });
    setCurrentStep(5);
  };

  const submitToVendor = () => {
    alert(
      "Design successfully submitted to " +
        pricing.vendor.name +
        "!\n\nYou will receive a confirmation email shortly."
    );
    setCurrentStep(1);
    setInspirationData({ type: "", files: [], description: "", imageUrl: "" });
    setGeneratedMockups([]);
    setSelectedMockup(null);
    setSelectedFabric(null);
    setSelectedSilhouette(null);
    setPricing(null);
    setDesignElements([]);
  };

  // const StepIndicator = () => (
  //   <div className="flex items-center justify-center mb-8">
  //     {[1, 2, 3, 4, 5].map((step, index) => {
  //       const isActive = currentStep >= step;
  //       const stepClass = isActive ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600';
  //       const lineClass = currentStep > step ? 'bg-blue-600' : 'bg-gray-200';

  //       return (
  //         <div key={step} className="flex items-center">
  //           <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium ${stepClass}`}>
  //             {step}
  //           </div>
  //           {index < 4 && (
  //             <div className={`w-12 h-1 mx-2 ${lineClass}`} />
  //           )}
  //         </div>
  //       );
  //     })}
  //   </div>
  // );
  const StepIndicator = () => (
    <div className="flex items-center justify-center mb-8 w-full px-2">
      {[1, 2, 3, 4, 5].map((step, index) => {
        let stepClass = "bg-gray-200 text-gray-600"; // default upcoming
        let lineClass = "bg-gray-200";

        if (currentStep > step) {
          // ✅ completed
          stepClass = "bg-green-600 text-white";
          lineClass = "bg-green-600";
        } else if (currentStep === step) {
          // 🔵 active
          stepClass = "bg-blue-600 text-white";
        }

        return (
          <div key={step} className="flex items-center">
            <div
              className={`flex items-center justify-center rounded-full font-medium ${stepClass}  w-8 h-8 text-xs sm:w-10 sm:h-10 sm:text-sm`}
            >
              {step}
            </div>
           {index < 4 && (
            <div
  className={`h-1 mx-1 sm:mx-2 ${lineClass} w-8 sm:w-12 md:w-16 lg:w-18`}
/>
          )}
          </div>
        );
      })}
    </div>
  );

  const hasInput =
    inspirationData.files.length > 0 ||
    inspirationData.description ||
    inspirationData.imageUrl;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-3 py-3">
          <h1 className="text-3xl font-bold text-gray-900">
            Custom Design Platform
          </h1>
          <p className="text-gray-600 mt-2">
            From inspiration to production in minutes
          </p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <StepIndicator />

        {/* Step 1: Inspiration Input */}
        {currentStep === 1 && (
          <div className="bg-white rounded-lg shadow-[0_8px_30px_rgb(0,0,0,0.12)] p-8">
            <h2 className="text-2xl font-semibold mb-6 flex items-center">
              <Upload className="mr-3" />
              Share Your Inspiration
            </h2>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Upload Board */}
              <div className="border-2 border-dashed border-gray-500 rounded-lg p-6 shadow-[0_3px_10px_rgb(0,0,0,0.2)] text-center hover:border-blue-400 transition-colors bg-amber-50 transition delay-100 duration-200 ease-in-out hover:-translate-y-1 hover:scale-105">
                {/* <Image className="mx-auto mb-4 text-gray-400" size={48} /> */}
                <div className="flex justify-center">
                  <div
                    className=" text-white flex items-center justify-center"
                    style={{
                      width: "65px",
                      height: "65px",
                      borderRadius: "50%",
                      backgroundColor:"#90A1B9"
                    }}
                  >
                <i
                  className="bi bi-images  icon-float"
                  style={{ fontSize: "30px" }}
                ></i>
                </div>
                </div>
                <h3 className="font-medium mb-2 mt-2">Upload Inspiration Board</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Upload images that inspire your design
                </p>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="rounded-pill text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
                  style={{backgroundColor:"#62748E"}}
                >
                 <i className="bi bi-upload mr-2"></i> Choose Files
                </button>
                {inspirationData.files.length > 0 && (
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    {inspirationData.files.map((file, index) => (
                      <img
                        key={index}
                        src={file.url}
                        alt={file.name}
                        className="w-full h-20 object-cover rounded"
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Text Description */}
              <div className="border border-gray-300 rounded-lg p-6 shadow-[0_3px_10px_rgb(0,0,0,0.2)] transition delay-100 duration-200 ease-in-out hover:-translate-y-1 hover:scale-105">
                {/* <Type className="mx-auto mb-4 text-gray-400" size={48} /> */}
                 <div className="flex justify-center">
                  <div
                    className=" text-white flex items-center justify-center"
                    style={{
                      width: "65px",
                      height: "65px",
                      borderRadius: "50%",
                      backgroundColor:"#90A1B9"
                    }}
                  >
                <i
                  className="bi bi-chat-left-text-fill icon-float"
                  style={{ fontSize: "30px" }}
                ></i>
                </div>
                </div>
                <h3 className="text-center font-medium mb-2 mt-2">Describe Your Vision</h3>
                <p className="text-sm text-gray-600 mb-4 text-center">
                  Tell us about your design idea
                </p>
                <textarea
                  className="w-full h-32 p-3 border-2 border-gray-300 rounded-md resize-none"
                  placeholder="Describe your design idea in detail..."
                  value={inspirationData.description}
                  onChange={(e) =>
                    setInspirationData((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                />
              </div>

              {/* Image URL */}
              <div className="border border-gray-300 rounded-lg p-6 shadow-[0_3px_10px_rgb(0,0,0,0.2)] transition delay-100 duration-200 ease-in-out hover:-translate-y-1 hover:scale-105">
                {/* <Image className="mx-auto mb-4 text-gray-400" size={48} /> */}
                <div className="flex justify-center">
                  <div
                    className=" text-white flex items-center justify-center"
                    style={{
                      width: "65px",
                      height: "65px",
                      borderRadius: "50%",
                      backgroundColor:"#90A1B9"
                    }}
                  >
                    <i
                      className="bi bi-link-45deg icon-float"
                      style={{ fontSize: "30px" }}
                    ></i>
                  </div>
                </div>

                <h3 className="font-medium mb-2 mt-2 text-center">Reference Image URL</h3>
                <p className="text-sm text-gray-600 mb-4 text-center">
                  Paste a link to an inspiring image
                </p>
                <input
                  type="url"
                  className="w-full p-3 border-2 border-gray-300 rounded-md"
                  placeholder="https://example.com/image.jpg"
                  value={inspirationData.imageUrl}
                  onChange={(e) =>
                    setInspirationData((prev) => ({
                      ...prev,
                      imageUrl: e.target.value,
                    }))
                  }
                />
                {inspirationData.imageUrl && (
                  <img
                    src={inspirationData.imageUrl}
                    alt="Reference"
                    className="w-full h-32 object-cover rounded mt-4"
                  />
                )}
              </div>
            </div>

            <div className="mt-8 text-center">
              <button
                onClick={generateMockups}
                disabled={!hasInput}
                className="bg-blue-600 text-white px-8 py-3 rounded-md font-medium hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
              >
                Generate Design Mockups
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Generated Mockups */}
        {currentStep === 2 && (
          <div className="bg-white rounded-lg p-8 shadow-[0_8px_30px_rgb(0,0,0,0.12)]">
            <h2 className="text-2xl font-semibold mb-6">
              Choose Your Starting Design
            </h2>

            <div className="grid md:grid-cols-3 gap-6">
              {generatedMockups.map((mockup) => (
                <div
                  key={mockup.id}
                  className="border shadow-[0_3px_10px_rgb(0,0,0,0.2)] border-gray-300 rounded-lg p-2 hover:border-blue-400 cursor-pointer transition-colors transition delay-100 duration-200 ease-in-out hover:-translate-y-1 hover:scale-105"
                >
                  <img
                    src={mockup.url}
                    alt={mockup.name}
                    className="w-full h-64 object-cover mb-4 bg-gray-100"
                  />
                  <h3 className="font-medium text-center mb-4">
                    {mockup.name}
                  </h3>
                  <button
                    onClick={() => selectMockup(mockup)}
                    className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-colors"
                  >
                    Select This Design
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Design Editor */}
        {currentStep === 3 && selectedMockup && (
          <div className="bg-white rounded-lg shadow-sm p-8">
            <h2 className="text-2xl font-semibold mb-6 flex items-center">
              <Edit3 className="mr-3" />
              Edit Your Design
            </h2>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Canvas */}
              <div className="lg:col-span-2">
                <div className="relative border border-gray-300 rounded-lg overflow-hidden bg-gray-100">
                  <img
                    src={selectedMockup.url}
                    alt="Design Canvas"
                    className="w-full h-97 object-cover"
                  />
                  {designElements.map((element) => {
                    const isSelected = selectedElement === element.id;
                    const elementClass = isSelected
                      ? "ring-2 ring-blue-500"
                      : "";
                    return (
                      <div
                        key={element.id}
                        className={`absolute cursor-move ${elementClass}`}
                        style={{
                          left: `${element.x}px`,
                          top: `${element.y}px`,
                          fontSize: `${element.fontSize}px`,
                          color: element.color,
                        }}
                        onClick={() => setSelectedElement(element.id)}
                      >
                        {element.content}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Tools */}
              <div className="space-y-6">
                <div>
                  <h3 className="font-medium mb-3">Add Elements</h3>
                  <button
                    onClick={addTextElement}
                    className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
                  >
                    <Plus className="mr-2" size={16} />
                    Add Text
                  </button>
                </div>

                {selectedElement && (
                  <div>
                    <h3 className="font-medium mb-3">Edit Selected Element</h3>
                    {designElements.find((el) => el.id === selectedElement)
                      ?.type === "text" && (
                      <div className="space-y-3">
                        <input
                          type="text"
                          className="w-full p-2 border border-gray-300 rounded"
                          value={
                            designElements.find(
                              (el) => el.id === selectedElement
                            )?.content || ""
                          }
                          onChange={(e) =>
                            updateElement(selectedElement, {
                              content: e.target.value,
                            })
                          }
                        />
                        <input
                          type="color"
                          className="w-full h-10 border border-gray-300 rounded"
                          value={
                            designElements.find(
                              (el) => el.id === selectedElement
                            )?.color || "#000000"
                          }
                          onChange={(e) =>
                            updateElement(selectedElement, {
                              color: e.target.value,
                            })
                          }
                        />
                        <input
                          type="range"
                          min="12"
                          max="48"
                          className="w-full"
                          value={
                            designElements.find(
                              (el) => el.id === selectedElement
                            )?.fontSize || 20
                          }
                          onChange={(e) =>
                            updateElement(selectedElement, {
                              fontSize: parseInt(e.target.value),
                            })
                          }
                        />
                      </div>
                    )}
                  </div>
                )}

                <button
                  onClick={() => setCurrentStep(4)}
                  className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 transition-colors"
                >
                  Continue to Materials
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Fabric & Silhouette Selection */}
        {currentStep === 4 && (
          <div className="bg-white rounded-lg shadow-sm p-8">
            <h2 className="text-2xl font-semibold mb-6 flex items-center">
              <Palette className="mr-3" />
              Choose Materials & Style
            </h2>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Fabrics */}
              <div>
                <h3 className="text-xl font-medium mb-4">Select Fabric</h3>
                <div className="grid gap-4">
                  {fabrics.map((fabric) => {
                    const isSelected = selectedFabric?.id === fabric.id;
                    const cardClass = isSelected
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-300 hover:border-gray-400";

                    return (
                      <div
                        key={fabric.id}
                        className={`border rounded-lg p-4 cursor-pointer transition-colors ${cardClass}`}
                        onClick={() => setSelectedFabric(fabric)}
                      >
                        <div className="flex items-start space-x-4">
                          <img
                            src={fabric.image}
                            alt={fabric.name}
                            className="w-16 h-16 rounded object-cover bg-gray-200"
                          />
                          <div className="flex-1">
                            <h4 className="font-medium">{fabric.name}</h4>
                            <p className="text-sm text-gray-600">
                              {fabric.description}
                            </p>
                            <p className="text-lg font-semibold text-green-600">
                              ${fabric.price}/yard
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Silhouettes */}
              <div>
                <h3 className="text-xl font-medium mb-4">Select Silhouette</h3>
                <div className="grid gap-4">
                  {silhouettes.map((silhouette) => {
                    const isSelected = selectedSilhouette?.id === silhouette.id;
                    const cardClass = isSelected
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-300 hover:border-gray-400";

                    return (
                      <div
                        key={silhouette.id}
                        className={`border rounded-lg p-4 cursor-pointer transition-colors ${cardClass}`}
                        onClick={() => setSelectedSilhouette(silhouette)}
                      >
                        <div className="flex items-start space-x-4">
                          <img
                            src={silhouette.image}
                            alt={silhouette.name}
                            className="w-16 h-16 rounded object-cover bg-gray-200"
                          />
                          <div className="flex-1">
                            <h4 className="font-medium">{silhouette.name}</h4>
                            <p className="text-sm text-gray-600">
                              {silhouette.description}
                            </p>
                            <div className="flex items-center mt-1">
                              <span className="text-sm text-gray-500">
                                Complexity:
                              </span>
                              {Array.from(
                                { length: silhouette.complexity },
                                (_, i) => (
                                  <div
                                    key={i}
                                    className="w-2 h-2 bg-orange-400 rounded-full ml-1"
                                  />
                                )
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-8 text-center">
              <button
                onClick={calculatePricing}
                disabled={!selectedFabric || !selectedSilhouette}
                className="bg-blue-600 text-white px-8 py-3 rounded-md font-medium hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
              >
                Calculate Price & Find Vendor
              </button>
            </div>
          </div>
        )}

        {/* Step 5: Pricing & Vendor Assignment */}
        {currentStep === 5 && pricing && (
          <div className="bg-white rounded-lg shadow-sm p-8">
            <h2 className="text-2xl font-bold mb-6 flex items-center">
              {/* <DollarSign className="mr-3" /> */}
              $ Price Estimate & Vendor Assignment
            </h2>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Pricing Breakdown */}
              <div>
                <h3 className="text-xl font-medium">Cost Breakdown</h3>
                <div className="bg-gray-50 rounded-lg p-6">
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>Materials ({selectedFabric.name})</span>
                      <span>${pricing.materialCost.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Labor ({selectedSilhouette.name})</span>
                      <span>${pricing.laborCost.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Vendor Fee</span>
                      <span>${pricing.vendorFee.toFixed(2)}</span>
                    </div>
                    <hr className="border-gray-500" />
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>${pricing.subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Tax (8%)</span>
                      <span>${pricing.tax.toFixed(2)}</span>
                    </div>
                    <hr className="border-gray-500" />
                    <div className="flex justify-between text-xl font-bold">
                      <span>Total</span>
                      <span>${pricing.total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Assigned Vendor */}
              <div>
                <h3 className="text-xl font-medium mb-4">Recommended Vendor</h3>
                <div className="border border-gray-300 rounded-lg p-6">
                  <h4 className="text-lg font-semibold">
                    {pricing.vendor.name}
                  </h4>
                  <p className="text-gray-600 mt-1">
                    Specialty: {pricing.vendor.specialty}
                  </p>
                  <p className="text-gray-600">
                    Location: {pricing.vendor.location}
                  </p>
                  <div className="mt-4 p-3 bg-green-50 rounded-md">
                    <p className="text-green-800 text-sm">
                      ✓ Best match for your design requirements
                    </p>
                    <p className="text-green-800 text-sm">
                      ✓ Estimated completion: 7-10 business days
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="text-xl font-medium mb-4">Order Summary</h3>
              <div className="bg-gray-50 rounded-lg p-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-2">Design Details</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Selected mockup: {selectedMockup.name}</li>
                      <li>• Fabric: {selectedFabric.name}</li>
                      <li>• Silhouette: {selectedSilhouette.name}</li>
                      <li>
                        • Custom elements: {designElements.length} item(s)
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Production Details</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Vendor: {pricing.vendor.name}</li>
                      <li>• Location: {pricing.vendor.location}</li>
                      <li>• Estimated delivery: 7-10 days</li>
                      <li>• Total cost: ${pricing.total.toFixed(2)}</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 text-center">
              <button
                onClick={submitToVendor}
                className="bg-green-600 text-white px-8 py-3 rounded-md font-medium hover:bg-green-700 transition-colors flex items-center mx-auto"
              >
                <Send className="mr-2" size={20} />
                Submit Order to Vendor
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default CustomDesignPlatform;
