report({
  "testSuite": "BackstopJS",
  "tests": [
    {
      "pair": {
        "reference": "../bitmaps_reference/Entire_document.png",
        "test": "../bitmaps_test/20260331-142337/Entire_document.png",
        "selector": "document",
        "fileName": "Entire_document.png",
        "label": "Entire document",
        "requireSameDimensions": false,
        "misMatchThreshold": 1,
        "url": "http://localhost:3001/index.html",
        "referenceUrl": "https://mate-academy.github.io/layout_solutions/hello-world/",
        "expect": 0,
        "viewportLabel": "custom-size",
        "diff": {
          "isSameDimensions": false,
          "dimensionDifference": {
            "width": 0,
            "height": -114
          },
          "rawMisMatchPercentage": 3.435975609756098,
          "misMatchPercentage": "3.44",
          "analysisTime": 3
        },
        "diffImage": "../bitmaps_test/20260331-142337/failed_diff_Entire_document.png"
      },
      "status": "fail"
    }
  ]
});