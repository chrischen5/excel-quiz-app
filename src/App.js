import React, { useState, useEffect } from 'react';
import { CheckCircle, XCircle, RotateCcw, Trophy, BookOpen, Edit3, Home, FileText, User, BarChart3, LogOut, Zap, Target, Award, TrendingUp, Brain, Clock } from 'lucide-react';

const ExcelQuizApp = () => {
  const [currentScreen, setCurrentScreen] = useState('landing');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);
  const [currentQuestions, setCurrentQuestions] = useState([]);
  const [showHint, setShowHint] = useState(false);
  
  const [currentUser, setCurrentUser] = useState(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [isSignup, setIsSignup] = useState(false);
  const [authError, setAuthError] = useState('');
  const [users, setUsers] = useState({});
  const [userProgress, setUserProgress] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
        const savedUsers = localStorage.getItem('excelQuizUsers');
        if (savedUsers) {
          setUsers(JSON.parse(savedUsers));
      }
    } catch (error) {
      console.log('No saved users yet');
    }
    setIsLoading(false);
  };

  const handleAuth = async () => {
    setAuthError('');
    
    if (!username || !password) {
      setAuthError('Please enter username and password');
      return;
    }

    if (isSignup) {
      if (!email) {
        setAuthError('Please enter email address');
        return;
      }
      if (users[username]) {
        setAuthError('Username already exists');
        return;
      }
      const newUsers = { ...users, [username]: { password, email, progress: {} } };
      setUsers(newUsers);
      try {
        await localStorage.setItem('excelQuizUsers', JSON.stringify(newUsers));
      } catch (error) {
        console.error('Error saving user:', error);
      }
      setCurrentUser(username);
      setUserProgress({});
      setCurrentScreen('menu');
    } else {
      if (!users[username] || users[username].password !== password) {
        setAuthError('Login failed: Invalid username or password');
        return;
      }
      setCurrentUser(username);
      setUserProgress(users[username].progress || {});
      setCurrentScreen('menu');
    }
    setUsername('');
    setPassword('');
    setEmail('');
  };

  const toggleAuthMode = () => {
    setIsSignup(!isSignup);
    setUsername('');
    setPassword('');
    setEmail('');
    setAuthError('');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setUserProgress({});
    setCurrentScreen('landing');
  };

  const saveProgress = async (category, correct, total, questionId) => {
    if (!currentUser) return;

    const newProgress = { ...userProgress };
    if (!newProgress[category]) {
      newProgress[category] = { correct: 0, total: 0, weakQuestions: [] };
    }
    newProgress[category].correct += correct ? 1 : 0;
    newProgress[category].total += 1;
    
    if (!correct && questionId) {
      if (!newProgress[category].weakQuestions) {
        newProgress[category].weakQuestions = [];
      }
      if (!newProgress[category].weakQuestions.includes(questionId)) {
        newProgress[category].weakQuestions.push(questionId);
      }
    }

    setUserProgress(newProgress);
    
    const updatedUsers = { ...users };
    updatedUsers[currentUser].progress = newProgress;
    setUsers(updatedUsers);
    try {
      await localStorage.setItem('excelQuizUsers', JSON.stringify(updatedUsers));
    } catch (error) {
      console.error('Error saving progress:', error);
    }
  };

  const mcqQuestions = [
    // Filters (8 questions)
    { id: "mcq_1", category: "Filters", question: "Which feature allows you to filter data based on multiple criteria?", options: ["AutoFilter", "Advanced Filter", "Quick Filter", "Simple Filter"], correct: 1 },
    { id: "mcq_2", category: "Filters", question: "What happens to filtered-out rows in Excel?", options: ["Deleted", "Hidden temporarily", "Moved to another sheet", "Grayed out"], correct: 1 },
    { id: "mcq_3", category: "Filters", question: "Which filter type allows filtering by cell color?", options: ["Text Filter", "Number Filter", "Color Filter", "Custom Filter"], correct: 2 },
    { id: "mcq_4", category: "Filters", question: "How do you remove all filters from a worksheet?", options: ["Delete the data", "Click Clear in Data tab", "Press Ctrl+Z", "Select all and delete"], correct: 1 },
    { id: "mcq_5", category: "Filters", question: "Which keyboard shortcut applies AutoFilter?", options: ["Ctrl+Shift+L", "Ctrl+F", "Alt+F", "Ctrl+L"], correct: 0 },
    { id: "mcq_6", category: "Filters", question: "What icon indicates a column is filtered?", options: ["Red triangle", "Funnel with checkmark", "Blue star", "Green circle"], correct: 1 },
    { id: "mcq_7", category: "Filters", question: "Can you filter by multiple columns simultaneously?", options: ["No, only one at a time", "Yes, with AutoFilter", "Only with Advanced Filter", "Only in Excel 365"], correct: 1 },
    { id: "mcq_8", category: "Filters", question: "What does 'Text Filters > Contains' do?", options: ["Finds exact matches", "Finds cells containing the text anywhere", "Finds cells starting with text", "Deletes text"], correct: 1 },
    
    // Built-in Functions (25 questions)
    { id: "mcq_9", category: "Built-in Functions", question: "Which function counts only non-empty cells?", options: ["COUNT()", "COUNTA()", "COUNTIF()", "COUNTBLANK()"], correct: 1 },
    { id: "mcq_10", category: "Built-in Functions", question: "What does TRIM() do?", options: ["Deletes cells", "Removes extra spaces", "Cuts text", "Rounds numbers"], correct: 1 },
    { id: "mcq_11", category: "Built-in Functions", question: "Which function returns the largest value?", options: ["LARGE()", "MAX()", "BIGGEST()", "TOP()"], correct: 1 },
    { id: "mcq_12", category: "Built-in Functions", question: "What does SUMIF do?", options: ["Sums all cells", "Sums cells meeting condition", "Counts cells", "Averages cells"], correct: 1 },
    { id: "mcq_13", category: "Built-in Functions", question: "Which function joins text strings?", options: ["COMBINE()", "CONCATENATE()", "JOIN()", "MERGE()"], correct: 1 },
    { id: "mcq_14", category: "Built-in Functions", question: "What does ABS() return?", options: ["Absolute value", "Average value", "Actual value", "Approximate value"], correct: 0 },
    { id: "mcq_15", category: "Built-in Functions", question: "What does ROUND() do?", options: ["Rounds up always", "Rounds down always", "Rounds to nearest value", "Creates circles"], correct: 2 },
    { id: "mcq_16", category: "Built-in Functions", question: "What does NOW() return?", options: ["Current date only", "Current time only", "Current date and time", "Tomorrow's date"], correct: 2 },
    { id: "mcq_17", category: "Built-in Functions", question: "Which function calculates average?", options: ["MEAN()", "AVERAGE()", "AVG()", "Both B and C"], correct: 1 },
    { id: "mcq_18", category: "Built-in Functions", question: "What does IFERROR do?", options: ["Creates errors", "Returns value if no error", "Deletes errors", "Highlights errors"], correct: 1 },
    { id: "mcq_19", category: "Built-in Functions", question: "What does COUNTBLANK() count?", options: ["All cells", "Cells with zeros", "Empty cells", "Cells with spaces"], correct: 2 },
    { id: "mcq_20", category: "Built-in Functions", question: "What's the difference between COUNT and COUNTA?", options: ["No difference", "COUNT counts numbers, COUNTA counts all non-empty", "COUNT is faster", "COUNTA is newer"], correct: 1 },
    { id: "mcq_21", category: "Built-in Functions", question: "What does MEDIAN return?", options: ["Average value", "Middle value", "Most common value", "Largest value"], correct: 1 },
    { id: "mcq_22", category: "Built-in Functions", question: "What does MODE return?", options: ["Average", "Median", "Most frequently occurring value", "Minimum value"], correct: 2 },
    { id: "mcq_23", category: "Built-in Functions", question: "What does SQRT calculate?", options: ["Square", "Square root", "Power of 2", "Cube root"], correct: 1 },
    { id: "mcq_24", category: "Built-in Functions", question: "What does INT() do?", options: ["Rounds to nearest", "Rounds up", "Rounds down to integer", "Adds integers"], correct: 2 },
    { id: "mcq_25", category: "Built-in Functions", question: "What does MOD() return?", options: ["Mode", "Remainder after division", "Modulus", "Multiplication"], correct: 1 },
    { id: "mcq_26", category: "Built-in Functions", question: "What does SUMPRODUCT do?", options: ["Sums products", "Multiplies arrays and sums", "Sums then multiplies", "Products of sums"], correct: 1 },
    { id: "mcq_27", category: "Built-in Functions", question: "Which function returns kth largest value?", options: ["MAX()", "LARGE()", "TOP()", "RANK()"], correct: 1 },
    { id: "mcq_28", category: "Built-in Functions", question: "Which function returns kth smallest value?", options: ["MIN()", "SMALL()", "BOTTOM()", "LEAST()"], correct: 1 },
    { id: "mcq_29", category: "Built-in Functions", question: "What does POWER(2,3) return?", options: ["6", "8", "5", "9"], correct: 1 },
    { id: "mcq_30", category: "Built-in Functions", question: "What does PI() return?", options: ["3", "3.14", "Value of pi (3.14159...)", "180"], correct: 2 },
    { id: "mcq_31", category: "Built-in Functions", question: "What does RAND() generate?", options: ["Random integer", "Random decimal 0-1", "Random date", "Random text"], correct: 1 },
    { id: "mcq_32", category: "Built-in Functions", question: "What does TODAY() return?", options: ["Current date", "Current time", "Date and time", "Tomorrow's date"], correct: 0 },
    { id: "mcq_33", category: "Built-in Functions", question: "What does STDEV calculate?", options: ["Standard error", "Standard deviation", "Statistical data", "State deviation"], correct: 1 },
    
    // Data Lookup Functions (18 questions)
    { id: "mcq_34", category: "Data Lookup Functions", question: "Which is more flexible than VLOOKUP?", options: ["HLOOKUP + MATCH", "INDEX + MATCH", "LOOKUP + INDEX", "MATCH + FIND"], correct: 1 },
    { id: "mcq_35", category: "Data Lookup Functions", question: "What does MATCH() return?", options: ["The value found", "Position of the value", "TRUE or FALSE", "A cell reference"], correct: 1 },
    { id: "mcq_36", category: "Data Lookup Functions", question: "What is VLOOKUP's main limitation?", options: ["Too slow", "Can only look to the right", "Only works with numbers", "Requires sorted data"], correct: 1 },
    { id: "mcq_37", category: "Data Lookup Functions", question: "What does HLOOKUP stand for?", options: ["High Lookup", "Horizontal Lookup", "Helper Lookup", "Hybrid Lookup"], correct: 1 },
    { id: "mcq_38", category: "Data Lookup Functions", question: "Which is the newest lookup function in Excel 365?", options: ["VLOOKUP", "XLOOKUP", "NEWLOOKUP", "SMARTLOOKUP"], correct: 1 },
    { id: "mcq_39", category: "Data Lookup Functions", question: "What does INDEX return?", options: ["A list of values", "Value at specific position", "The row number", "The column letter"], correct: 1 },
    { id: "mcq_40", category: "Data Lookup Functions", question: "In MATCH, what does argument 0 mean?", options: ["Approximate match", "Exact match", "Greater than", "Less than"], correct: 1 },
    { id: "mcq_41", category: "Data Lookup Functions", question: "In VLOOKUP fourth argument, what does FALSE mean?", options: ["Approximate match", "Exact match", "Sorts data", "Returns error"], correct: 1 },
    { id: "mcq_42", category: "Data Lookup Functions", question: "Can VLOOKUP look to the left?", options: ["Yes always", "No, only to the right", "Yes with special syntax", "Only in Excel 365"], correct: 1 },
    { id: "mcq_43", category: "Data Lookup Functions", question: "What does CHOOSE function do?", options: ["Selects cells", "Returns value from list based on index", "Chooses random numbers", "Filters data"], correct: 1 },
    { id: "mcq_44", category: "Data Lookup Functions", question: "What does OFFSET return?", options: ["Original cell", "Reference offset from starting point", "Error message", "Cell value"], correct: 1 },
    { id: "mcq_45", category: "Data Lookup Functions", question: "What does INDIRECT do?", options: ["Points to cells", "Returns reference specified by text string", "Creates hyperlinks", "Deletes references"], correct: 1 },
    { id: "mcq_46", category: "Data Lookup Functions", question: "In VLOOKUP, what does col_index_num represent?", options: ["Row to return", "Column number to return from table", "Number of columns", "Index of lookup value"], correct: 1 },
    { id: "mcq_47", category: "Data Lookup Functions", question: "What happens if VLOOKUP doesn't find a match with FALSE?", options: ["Returns 0", "Returns #N/A error", "Returns blank", "Returns first value"], correct: 1 },
    { id: "mcq_48", category: "Data Lookup Functions", question: "What's advantage of XLOOKUP over VLOOKUP?", options: ["Faster", "Can search left or right", "Uses less memory", "Works in older Excel"], correct: 1 },
    { id: "mcq_49", category: "Data Lookup Functions", question: "In MATCH, what does argument 1 mean?", options: ["Exact match", "Less than or equal (requires sorted ascending)", "Greater than", "Approximate"], correct: 1 },
    { id: "mcq_50", category: "Data Lookup Functions", question: "What does LOOKUP function do?", options: ["Creates lookups", "Searches row or column and returns value", "Locks cells", "Links sheets"], correct: 1 },
    { id: "mcq_51", category: "Data Lookup Functions", question: "Can INDEX-MATCH look left?", options: ["No", "Yes, that's one of its advantages", "Only in Excel 365", "Only with helper columns"], correct: 1 },
    
    // Pivot Tables (12 questions)
    { id: "mcq_52", category: "Pivot Tables", question: "Which area contains fields you want to summarize?", options: ["Filters", "Columns", "Rows", "Values"], correct: 3 },
    { id: "mcq_53", category: "Pivot Tables", question: "What happens when you refresh a Pivot Table?", options: ["Deletes source data", "Updates to reflect changes", "Creates new table", "Resets formatting"], correct: 1 },
    { id: "mcq_54", category: "Pivot Tables", question: "Which is NOT valid in Pivot Tables?", options: ["Sum", "Average", "Median", "Count"], correct: 2 },
    { id: "mcq_55", category: "Pivot Tables", question: "How do you create a Pivot Table?", options: ["Insert tab > Pivot Table", "Data tab > Pivot Table", "Home tab > Pivot", "View tab > Pivot"], correct: 0 },
    { id: "mcq_56", category: "Pivot Tables", question: "Can you create a chart from a Pivot Table?", options: ["No", "Yes, called a Pivot Chart", "Only in Excel 365", "Only with macros"], correct: 1 },
    { id: "mcq_57", category: "Pivot Tables", question: "What is purpose of Filters area in Pivot Table?", options: ["Delete data", "Filter the entire table", "Sort columns", "Format cells"], correct: 1 },
    { id: "mcq_58", category: "Pivot Tables", question: "Can you group dates in a Pivot Table?", options: ["No", "Yes, by months, quarters, years", "Only manually", "Only with VBA"], correct: 1 },
    { id: "mcq_59", category: "Pivot Tables", question: "What does Slicers do in Pivot Tables?", options: ["Cuts data", "Provides visual filtering", "Deletes rows", "Splits tables"], correct: 1 },
    { id: "mcq_60", category: "Pivot Tables", question: "Where is source data stored for Pivot Table?", options: ["In the pivot", "In original worksheet", "In pivot cache", "In memory"], correct: 2 },
    { id: "mcq_61", category: "Pivot Tables", question: "Can you have multiple value fields in Pivot Table?", options: ["No, only one", "Yes, multiple fields", "Only two", "Only with special add-in"], correct: 1 },
    { id: "mcq_62", category: "Pivot Tables", question: "What does 'Show Values As' allow?", options: ["Format values", "Calculate % of total, running totals, etc", "Hide values", "Sort values"], correct: 1 },
    { id: "mcq_63", category: "Pivot Tables", question: "Can you edit data directly in Pivot Table?", options: ["Yes freely", "No, must edit source data", "Only numbers", "Only text"], correct: 1 },
    
    // Data Visualizations (12 questions)
    { id: "mcq_64", category: "Data Visualizations", question: "Best chart for showing trends over time?", options: ["Pie Chart", "Bar Chart", "Line Chart", "Scatter Plot"], correct: 2 },
    { id: "mcq_65", category: "Data Visualizations", question: "Best chart for relationship between two variables?", options: ["Pie Chart", "Column Chart", "Line Chart", "Scatter Plot"], correct: 3 },
    { id: "mcq_66", category: "Data Visualizations", question: "What is a Pivot Chart?", options: ["A static chart", "Chart linked to Pivot Table", "A 3D chart only", "A chart that rotates"], correct: 1 },
    { id: "mcq_67", category: "Data Visualizations", question: "Best chart for showing proportions of a whole?", options: ["Line Chart", "Pie Chart", "Scatter Plot", "Bar Chart"], correct: 1 },
    { id: "mcq_68", category: "Data Visualizations", question: "What does combo chart allow?", options: ["Delete data", "Combine two chart types", "Filter data", "Sort data"], correct: 1 },
    { id: "mcq_69", category: "Data Visualizations", question: "Which chart shows data points as markers?", options: ["Pie Chart", "Line Chart", "Scatter Plot", "Bar Chart"], correct: 2 },
    { id: "mcq_70", category: "Data Visualizations", question: "What is a sparkline?", options: ["Large chart", "Mini chart in a cell", "Chart title", "Chart legend"], correct: 1 },
    { id: "mcq_71", category: "Data Visualizations", question: "Best chart to compare categories side by side?", options: ["Line Chart", "Column/Bar Chart", "Pie Chart", "Area Chart"], correct: 1 },
    { id: "mcq_72", category: "Data Visualizations", question: "What does a histogram show?", options: ["Time trends", "Frequency distribution", "Proportions", "Relationships"], correct: 1 },
    { id: "mcq_73", category: "Data Visualizations", question: "What's the purpose of chart legend?", options: ["Title the chart", "Explain data series", "Add decorations", "Show totals"], correct: 1 },
    { id: "mcq_74", category: "Data Visualizations", question: "Can you add trendline to charts?", options: ["No", "Yes, to show data trend", "Only in scatter plots", "Only manually"], correct: 1 },
    { id: "mcq_75", category: "Data Visualizations", question: "What's a waterfall chart used for?", options: ["Water data", "Show cumulative effect of values", "Ocean temperatures", "Cascade filters"], correct: 1 },
    
    // Text Functions (15 questions)
    { id: "mcq_76", category: "Text Functions", question: "Which function extracts characters from the left?", options: ["RIGHT()", "LEFT()", "MID()", "EXTRACT()"], correct: 1 },
    { id: "mcq_77", category: "Text Functions", question: "What does LEN() do?", options: ["Lengthens text", "Counts characters", "Removes spaces", "Joins text"], correct: 1 },
    { id: "mcq_78", category: "Text Functions", question: "Which function converts text to uppercase?", options: ["UPPER()", "CAPS()", "BIG()", "UP()"], correct: 0 },
    { id: "mcq_79", category: "Text Functions", question: "What does SUBSTITUTE do?", options: ["Adds text", "Replaces text", "Removes text", "Counts text"], correct: 1 },
    { id: "mcq_80", category: "Text Functions", question: "Which function removes extra spaces?", options: ["CLEAN()", "TRIM()", "REMOVE()", "SPACE()"], correct: 1 },
    { id: "mcq_81", category: "Text Functions", question: "What does PROPER() do?", options: ["Makes text proper", "Capitalizes first letter of each word", "Fixes spelling", "Formats properly"], correct: 1 },
    { id: "mcq_82", category: "Text Functions", question: "Which finds position of text (case-sensitive)?", options: ["SEARCH()", "FIND()", "LOCATE()", "POSITION()"], correct: 1 },
    { id: "mcq_83", category: "Text Functions", question: "What does TEXTJOIN do?", options: ["Joins cells", "Combines text with delimiter", "Creates text files", "Joins tables"], correct: 1 },
    { id: "mcq_84", category: "Text Functions", question: "What's difference between FIND and SEARCH?", options: ["No difference", "FIND is case-sensitive, SEARCH is not", "SEARCH is faster", "FIND finds numbers"], correct: 1 },
    { id: "mcq_85", category: "Text Functions", question: "What does MID extract?", options: ["Middle word", "Characters from middle at specified position", "Median value", "Center text"], correct: 1 },
    { id: "mcq_86", category: "Text Functions", question: "What does RIGHT() extract?", options: ["Correct values", "Characters from right side", "Right-aligned text", "Right answers"], correct: 1 },
    { id: "mcq_87", category: "Text Functions", question: "What does CONCAT do?", options: ["Contacts", "Joins text strings", "Concatenates numbers", "Creates categories"], correct: 1 },
    { id: "mcq_88", category: "Text Functions", question: "What does VALUE() do?", options: ["Adds value", "Converts text to number", "Values cells", "Validates data"], correct: 1 },
    { id: "mcq_89", category: "Text Functions", question: "What does TEXT() do?", options: ["Creates text", "Formats number as text", "Finds text", "Types text"], correct: 1 },
    { id: "mcq_90", category: "Text Functions", question: "What does CHAR(65) return?", options: ["65", "A", "Character 65", "ASCII"], correct: 1 },
    
    // Date & Time (10 questions)
    { id: "mcq_91", category: "Date & Time", question: "What's difference between TODAY() and NOW()?", options: ["No difference", "TODAY is date only, NOW is date and time", "NOW is faster", "TODAY is newer"], correct: 1 },
    { id: "mcq_92", category: "Date & Time", question: "What does YEAR() extract?", options: ["Current year", "Year from a date", "Years between dates", "Yearly data"], correct: 1 },
    { id: "mcq_93", category: "Date & Time", question: "What does EOMONTH return?", options: ["End of month date", "Every other month", "Error on month", "Estimated month"], correct: 0 },
    { id: "mcq_94", category: "Date & Time", question: "What does NETWORKDAYS calculate?", options: ["Network errors", "Working days between dates", "Days in network", "Net work days"], correct: 1 },
    { id: "mcq_95", category: "Date & Time", question: "What does WEEKDAY return?", options: ["Day name", "Day of week as number", "Weekend days", "Week day count"], correct: 1 },
    { id: "mcq_96", category: "Date & Time", question: "What does DATEDIF calculate?", options: ["Date difference", "Different dates", "Difficult dates", "Divided dates"], correct: 0 },
    { id: "mcq_97", category: "Date & Time", question: "What does EDATE do?", options: ["Electronic date", "Returns date after specified months", "Edits dates", "European date"], correct: 1 },
    { id: "mcq_98", category: "Date & Time", question: "What does WORKDAY return?", options: ["Working hours", "Date after specified working days", "Workday count", "Work schedule"], correct: 1 },
    { id: "mcq_99", category: "Date & Time", question: "What does DATE(2024,12,25) create?", options: ["Text string", "Specific date Dec 25, 2024", "Current date", "Date format"], correct: 1 },
    { id: "mcq_100", category: "Date & Time", question: "What does MONTH() extract?", options: ["Current month", "Month number from date", "Monthly data", "Month name"], correct: 1 },
    
    // Logical Functions (8 questions)
    { id: "mcq_101", category: "Logical Functions", question: "What does AND() return if all conditions are true?", options: ["1", "TRUE", "YES", "CORRECT"], correct: 1 },
    { id: "mcq_102", category: "Logical Functions", question: "What does OR() need to return TRUE?", options: ["All conditions true", "At least one condition true", "No conditions true", "Exactly two true"], correct: 1 },
    { id: "mcq_103", category: "Logical Functions", question: "What does NOT() do?", options: ["Returns nothing", "Reverses logical value", "Negates numbers", "Removes values"], correct: 1 },
    { id: "mcq_104", category: "Logical Functions", question: "What does XOR() return?", options: ["X or Y", "TRUE if odd number of conditions true", "Exclusive options", "Cross reference"], correct: 1 },
    { id: "mcq_105", category: "Logical Functions", question: "What does IFS() do?", options: ["If statements", "Tests multiple conditions in order", "If summary", "If system"], correct: 1 },
    { id: "mcq_106", category: "Logical Functions", question: "What's advantage of IFS over nested IF?", options: ["Faster", "Easier to read and write", "More accurate", "Uses less memory"], correct: 1 },
    { id: "mcq_107", category: "Logical Functions", question: "What does IFNA() handle?", options: ["All errors", "Only #N/A errors", "NA values", "Not available data"], correct: 1 },
    { id: "mcq_108", category: "Logical Functions", question: "When should you use IFERROR?", options: ["Always", "To handle potential errors gracefully", "Never", "Only with numbers"], correct: 1 }
  ];

  const fillBlankQuestions = [
    // Built-in Functions (25 questions)
    { id: "f1", category: "Built-in Functions", question: "Write formula to count cells in A1:A10 greater than 50", scenario: "A1:A10 has numbers", answer: "=COUNTIF(A1:A10,>50)", alternatives: ["=countif(a1:a10,>50)", "=COUNTIF(A1:A10,\">50\")"], hint: "=COUNTIF(range, criteria)" },
    { id: "f2", category: "Built-in Functions", question: "Sum all values in B1:B10", scenario: "B1:B10 has numbers", answer: "=SUM(B1:B10)", alternatives: ["=sum(b1:b10)"], hint: "=SUM(range)" },
    { id: "f3", category: "Built-in Functions", question: "Find largest value in C1:C20", scenario: "C1:C20 has test scores", answer: "=MAX(C1:C20)", alternatives: ["=max(c1:c20)"], hint: "=MAX(range)" },
    { id: "f4", category: "Built-in Functions", question: "Find smallest value in D1:D15", scenario: "D1:D15 has prices", answer: "=MIN(D1:D15)", alternatives: ["=min(d1:d15)"], hint: "=MIN(range)" },
    { id: "f5", category: "Built-in Functions", question: "Round A1 to 2 decimal places", scenario: "A1 = 3.14159", answer: "=ROUND(A1,2)", alternatives: ["=round(a1,2)"], hint: "=ROUND(number, num_digits)" },
    { id: "f6", category: "Built-in Functions", question: "Calculate average of E1:E10", scenario: "E1:E10 has scores", answer: "=AVERAGE(E1:E10)", alternatives: ["=average(e1:e10)", "=AVG(E1:E10)", "=avg(e1:e10)"], hint: "=AVERAGE(range)" },
    { id: "f7", category: "Built-in Functions", question: "Count all non-empty cells in F1:F20", scenario: "F1:F20 has mixed data", answer: "=COUNTA(F1:F20)", alternatives: ["=counta(f1:f20)"], hint: "=COUNTA(range)" },
    { id: "f8", category: "Built-in Functions", question: "Count only cells with numbers in G1:G15", scenario: "G1:G15 has text and numbers", answer: "=COUNT(G1:G15)", alternatives: ["=count(g1:g15)"], hint: "=COUNT(range)" },
    { id: "f9", category: "Built-in Functions", question: "Return absolute value of A5", scenario: "A5 = -25", answer: "=ABS(A5)", alternatives: ["=abs(a5)"], hint: "=ABS(number)" },
    { id: "f10", category: "Built-in Functions", question: "Calculate square root of B3", scenario: "B3 = 144", answer: "=SQRT(B3)", alternatives: ["=sqrt(b3)"], hint: "=SQRT(number)" },
    { id: "f11", category: "Built-in Functions", question: "If A1 > 60 show Pass else Fail", scenario: "A1 = 85", answer: "=IF(A1>60,Pass,Fail)", alternatives: ["=if(a1>60,pass,fail)", "=IF(A1>60,\"Pass\",\"Fail\")"], hint: "=IF(condition, value_if_true, value_if_false)" },
    { id: "f12", category: "Built-in Functions", question: "Sum B1:B10 where A1:A10 equals Sales", scenario: "A1:A10 has departments, B1:B10 has revenue", answer: "=SUMIF(A1:A10,Sales,B1:B10)", alternatives: ["=sumif(a1:a10,sales,b1:b10)", "=SUMIF(A1:A10,\"Sales\",B1:B10)"], hint: "=SUMIF(range, criteria, sum_range)" },
    { id: "f13", category: "Built-in Functions", question: "Average B1:B10 where A1:A10 equals A", scenario: "A1:A10 has grades, B1:B10 has scores", answer: "=AVERAGEIF(A1:A10,A,B1:B10)", alternatives: ["=averageif(a1:a10,a,b1:b10)", "=AVERAGEIF(A1:A10,\"A\",B1:B10)"], hint: "=AVERAGEIF(range, criteria, average_range)" },
    { id: "f14", category: "Built-in Functions", question: "Count cells in C1:C20 containing Complete", scenario: "C1:C20 has status values", answer: "=COUNTIF(C1:C20,Complete)", alternatives: ["=countif(c1:c20,complete)", "=COUNTIF(C1:C20,\"Complete\")"], hint: "=COUNTIF(range, criteria)" },
    { id: "f15", category: "Built-in Functions", question: "Sum values in D1:D15 greater than 1000", scenario: "D1:D15 has sales figures", answer: "=SUMIF(D1:D15,>1000)", alternatives: ["=sumif(d1:d15,>1000)", "=SUMIF(D1:D15,\">1000\")"], hint: "=SUMIF(range, criteria)" },
    { id: "f16", category: "Built-in Functions", question: "Find the 2nd largest value in A1:A20", scenario: "A1:A20 has sales numbers", answer: "=LARGE(A1:A20,2)", alternatives: ["=large(a1:a20,2)"], hint: "=LARGE(range, k)" },
    { id: "f17", category: "Built-in Functions", question: "Find the 3rd smallest value in B1:B15", scenario: "B1:B15 has prices", answer: "=SMALL(B1:B15,3)", alternatives: ["=small(b1:b15,3)"], hint: "=SMALL(range, k)" },
    { id: "f18", category: "Built-in Functions", question: "Calculate median of C1:C10", scenario: "C1:C10 has test scores", answer: "=MEDIAN(C1:C10)", alternatives: ["=median(c1:c10)"], hint: "=MEDIAN(range)" },
    { id: "f19", category: "Built-in Functions", question: "Count empty cells in D1:D20", scenario: "D1:D20 has some blanks", answer: "=COUNTBLANK(D1:D20)", alternatives: ["=countblank(d1:d20)"], hint: "=COUNTBLANK(range)" },
    { id: "f20", category: "Built-in Functions", question: "Round A1 down to integer", scenario: "A1 = 5.8", answer: "=INT(A1)", alternatives: ["=int(a1)", "=ROUNDDOWN(A1,0)"], hint: "=INT(number)" },
    { id: "f21", category: "Built-in Functions", question: "Get remainder when A1 is divided by 3", scenario: "A1 = 10", answer: "=MOD(A1,3)", alternatives: ["=mod(a1,3)"], hint: "=MOD(number, divisor)" },
    { id: "f22", category: "Built-in Functions", question: "Calculate 2 to the power of 5", scenario: "Need to calculate exponent", answer: "=POWER(2,5)", alternatives: ["=power(2,5)", "=2^5"], hint: "=POWER(number, power)" },
    { id: "f23", category: "Built-in Functions", question: "Multiply values in A1:A5 by B1:B5 and sum", scenario: "A1:A5 has quantities, B1:B5 has prices", answer: "=SUMPRODUCT(A1:A5,B1:B5)", alternatives: ["=sumproduct(a1:a5,b1:b5)"], hint: "=SUMPRODUCT(array1, array2)" },
    { id: "f24", category: "Built-in Functions", question: "Generate random number between 1 and 100", scenario: "Need random integer", answer: "=RANDBETWEEN(1,100)", alternatives: ["=randbetween(1,100)"], hint: "=RANDBETWEEN(bottom, top)" },
    { id: "f25", category: "Built-in Functions", question: "Return 0 if A1/B1 gives error, otherwise result", scenario: "A1 = 10, B1 might be 0", answer: "=IFERROR(A1/B1,0)", alternatives: ["=iferror(a1/b1,0)"], hint: "=IFERROR(value, value_if_error)" },
    
    // Text Functions (20 questions)
    { id: "f26", category: "Text Functions", question: "Extract first 5 characters from A1", scenario: "A1 = Excel2024", answer: "=LEFT(A1,5)", alternatives: ["=left(a1,5)"], hint: "=LEFT(text, num_chars)" },
    { id: "f27", category: "Text Functions", question: "Extract last 5 characters from B2", scenario: "B2 = Product-12345", answer: "=RIGHT(B2,5)", alternatives: ["=right(b2,5)"], hint: "=RIGHT(text, num_chars)" },
    { id: "f28", category: "Text Functions", question: "Extract 3 characters from C3 starting at position 5", scenario: "C3 = ABC-DEF-GHI", answer: "=MID(C3,5,3)", alternatives: ["=mid(c3,5,3)"], hint: "=MID(text, start_pos, num_chars)" },
    { id: "f29", category: "Text Functions", question: "Count characters in D4", scenario: "D4 = Hello World", answer: "=LEN(D4)", alternatives: ["=len(d4)"], hint: "=LEN(text)" },
    { id: "f30", category: "Text Functions", question: "Convert A1 to uppercase", scenario: "A1 = hello", answer: "=UPPER(A1)", alternatives: ["=upper(a1)"], hint: "=UPPER(text)" },
    { id: "f31", category: "Text Functions", question: "Convert B1 to lowercase", scenario: "B1 = EXCEL", answer: "=LOWER(B1)", alternatives: ["=lower(b1)"], hint: "=LOWER(text)" },
    { id: "f32", category: "Text Functions", question: "Remove extra spaces from C1", scenario: "C1 has extra spaces", answer: "=TRIM(C1)", alternatives: ["=trim(c1)"], hint: "=TRIM(text)" },
    { id: "f33", category: "Text Functions", question: "Capitalize first letter of each word in D1", scenario: "D1 = john smith", answer: "=PROPER(D1)", alternatives: ["=proper(d1)"], hint: "=PROPER(text)" },
    { id: "f34", category: "Text Functions", question: "Replace World with Excel in A1", scenario: "A1 = Hello World", answer: "=SUBSTITUTE(A1,World,Excel)", alternatives: ["=substitute(a1,world,excel)", "=SUBSTITUTE(A1,\"World\",\"Excel\")"], hint: "=SUBSTITUTE(text, old_text, new_text)" },
    { id: "f35", category: "Text Functions", question: "Find position of 'x' in A1 (case-sensitive)", scenario: "A1 = Excel", answer: "=FIND(x,A1)", alternatives: ["=find(x,a1)", "=FIND(\"x\",A1)"], hint: "=FIND(find_text, within_text)" },
    { id: "f36", category: "Text Functions", question: "Find position of 'e' in A1 (not case-sensitive)", scenario: "A1 = Excel", answer: "=SEARCH(e,A1)", alternatives: ["=search(e,a1)", "=SEARCH(\"e\",A1)"], hint: "=SEARCH(find_text, within_text)" },
    { id: "f37", category: "Text Functions", question: "Join A1 and B1 with space between", scenario: "A1 = John, B1 = Smith", answer: "=CONCATENATE(A1, ,B1)", alternatives: ["=concatenate(a1, ,b1)", "=A1&\" \"&B1", "=CONCAT(A1,\" \",B1)"], hint: "=CONCATENATE(text1, text2, ...)" },
    { id: "f38", category: "Text Functions", question: "Join A1:A5 with comma delimiter", scenario: "A1:A5 has names", answer: "=TEXTJOIN(,,TRUE,A1:A5)", alternatives: ["=textjoin(,,true,a1:a5)", "=TEXTJOIN(\",\",TRUE,A1:A5)"], hint: "=TEXTJOIN(delimiter, ignore_empty, text1, ...)" },
    { id: "f39", category: "Text Functions", question: "Convert number in A1 to text", scenario: "A1 = 123", answer: "=TEXT(A1,0)", alternatives: ["=text(a1,0)", "=TEXT(A1,\"0\")"], hint: "=TEXT(value, format_text)" },
    { id: "f40", category: "Text Functions", question: "Convert text '456' in A1 to number", scenario: "A1 = 456 (as text)", answer: "=VALUE(A1)", alternatives: ["=value(a1)"], hint: "=VALUE(text)" },
    { id: "f41", category: "Text Functions", question: "Get ASCII code of first character in A1", scenario: "A1 = ABC", answer: "=CODE(A1)", alternatives: ["=code(a1)"], hint: "=CODE(text)" },
    { id: "f42", category: "Text Functions", question: "Get character for ASCII code 65", scenario: "Need character from code", answer: "=CHAR(65)", alternatives: ["=char(65)"], hint: "=CHAR(number)" },
    { id: "f43", category: "Text Functions", question: "Replace first 3 characters of A1 with XYZ", scenario: "A1 = ABC123", answer: "=REPLACE(A1,1,3,XYZ)", alternatives: ["=replace(a1,1,3,xyz)", "=REPLACE(A1,1,3,\"XYZ\")"], hint: "=REPLACE(old_text, start_pos, num_chars, new_text)" },
    { id: "f44", category: "Text Functions", question: "Combine A1, B1, C1 in modern way", scenario: "A1 = First, B1 = Middle, C1 = Last", answer: "=CONCAT(A1,B1,C1)", alternatives: ["=concat(a1,b1,c1)"], hint: "=CONCAT(text1, text2, ...)" },
    { id: "f45", category: "Text Functions", question: "Extract 4 characters starting from position 2 in A1", scenario: "A1 = ABCDEFGH", answer: "=MID(A1,2,4)", alternatives: ["=mid(a1,2,4)"], hint: "=MID(text, start_pos, num_chars)" },
    
    // Data Lookup Functions (15 questions)
    { id: "f46", category: "Data Lookup Functions", question: "Look up A1 in B1:D10, return 3rd column, exact match", scenario: "A1 = ID123", answer: "=VLOOKUP(A1,B1:D10,3,FALSE)", alternatives: ["=VLOOKUP(A1,B1:D10,3,0)", "=vlookup(a1,b1:d10,3,false)", "=vlookup(a1,b1:d10,3,0)"], hint: "=VLOOKUP(value, table, col, FALSE)" },
    { id: "f47", category: "Data Lookup Functions", question: "Look up E5 in A1:C20, return 2nd column, exact", scenario: "E5 = EMP001", answer: "=VLOOKUP(E5,A1:C20,2,FALSE)", alternatives: ["=VLOOKUP(E5,A1:C20,2,0)", "=vlookup(e5,a1:c20,2,false)", "=vlookup(e5,a1:c20,2,0)"], hint: "=VLOOKUP(value, table, col, FALSE)" },
    { id: "f48", category: "Data Lookup Functions", question: "Get value from row 5 column 3 of A1:D10", scenario: "A1:D10 is data table", answer: "=INDEX(A1:D10,5,3)", alternatives: ["=index(a1:d10,5,3)"], hint: "=INDEX(array, row, col)" },
    { id: "f49", category: "Data Lookup Functions", question: "Find position of A1 in B1:B20, exact match", scenario: "A1 = Apple", answer: "=MATCH(A1,B1:B20,0)", alternatives: ["=match(a1,b1:b20,0)"], hint: "=MATCH(value, array, 0)" },
    { id: "f50", category: "Data Lookup Functions", question: "Use INDEX-MATCH: find A1 in B1:B10, return from C1:C10", scenario: "A1 = Product A", answer: "=INDEX(C1:C10,MATCH(A1,B1:B10,0))", alternatives: ["=index(c1:c10,match(a1,b1:b10,0))"], hint: "=INDEX(return_range, MATCH(value, lookup_range, 0))" },
    { id: "f51", category: "Data Lookup Functions", question: "HLOOKUP A1 in B1:F5, return 3rd row, exact", scenario: "A1 = Q1", answer: "=HLOOKUP(A1,B1:F5,3,FALSE)", alternatives: ["=HLOOKUP(A1,B1:F5,3,0)", "=hlookup(a1,b1:f5,3,false)", "=hlookup(a1,b1:f5,3,0)"], hint: "=HLOOKUP(value, table, row, FALSE)" },
    { id: "f52", category: "Data Lookup Functions", question: "Return value at row 2 column 4 of A1:E10", scenario: "Need specific cell from range", answer: "=INDEX(A1:E10,2,4)", alternatives: ["=index(a1:e10,2,4)"], hint: "=INDEX(array, row_num, column_num)" },
    { id: "f53", category: "Data Lookup Functions", question: "Find position of 'Manager' in A1:A50", scenario: "A1:A50 has job titles", answer: "=MATCH(Manager,A1:A50,0)", alternatives: ["=match(manager,a1:a50,0)", "=MATCH(\"Manager\",A1:A50,0)"], hint: "=MATCH(lookup_value, lookup_array, 0)" },
    { id: "f54", category: "Data Lookup Functions", question: "Choose 2nd value from list: Red, Blue, Green", scenario: "Need to select from options", answer: "=CHOOSE(2,Red,Blue,Green)", alternatives: ["=choose(2,red,blue,green)", "=CHOOSE(2,\"Red\",\"Blue\",\"Green\")"], hint: "=CHOOSE(index_num, value1, value2, ...)" },
    { id: "f55", category: "Data Lookup Functions", question: "Return reference 3 rows down and 2 columns right of A1", scenario: "Need offset reference", answer: "=OFFSET(A1,3,2)", alternatives: ["=offset(a1,3,2)"], hint: "=OFFSET(reference, rows, cols)" },
    { id: "f56", category: "Data Lookup Functions", question: "Create reference from text in A1", scenario: "A1 = B5", answer: "=INDIRECT(A1)", alternatives: ["=indirect(a1)"], hint: "=INDIRECT(ref_text)" },
    { id: "f57", category: "Data Lookup Functions", question: "Look up A1 in B1:E20, return column 3, exact", scenario: "A1 = SKU123", answer: "=VLOOKUP(A1,B1:E20,3,FALSE)", alternatives: ["=vlookup(a1,b1:e20,3,false)", "=VLOOKUP(A1,B1:E20,3,0)"], hint: "=VLOOKUP(lookup_value, table_array, col_index_num, FALSE)" },
    { id: "f58", category: "Data Lookup Functions", question: "Find position of 50 in A1:A100", scenario: "A1:A100 has numbers", answer: "=MATCH(50,A1:A100,0)", alternatives: ["=match(50,a1:a100,0)"], hint: "=MATCH(lookup_value, lookup_array, 0)" },
    { id: "f59", category: "Data Lookup Functions", question: "Get value from row 10 column 5 of range A1:F20", scenario: "Large data table", answer: "=INDEX(A1:F20,10,5)", alternatives: ["=index(a1:f20,10,5)"], hint: "=INDEX(array, row_num, column_num)" },
    { id: "f60", category: "Data Lookup Functions", question: "Look up value in A1 horizontally in row B1:F1, return row 2", scenario: "A1 = Month", answer: "=HLOOKUP(A1,B1:F2,2,FALSE)", alternatives: ["=hlookup(a1,b1:f2,2,false)", "=HLOOKUP(A1,B1:F2,2,0)"], hint: "=HLOOKUP(lookup_value, table_array, row_index_num, FALSE)" },
    
    // Date & Time Functions (10 questions)
    { id: "f61", category: "Date & Time", question: "Get current date", scenario: "Need today's date", answer: "=TODAY()", alternatives: ["=today()"], hint: "=TODAY()" },
    { id: "f62", category: "Date & Time", question: "Get current date and time", scenario: "Need current timestamp", answer: "=NOW()", alternatives: ["=now()"], hint: "=NOW()" },
    { id: "f63", category: "Date & Time", question: "Extract year from date in A1", scenario: "A1 = 12/25/2024", answer: "=YEAR(A1)", alternatives: ["=year(a1)"], hint: "=YEAR(date)" },
    { id: "f64", category: "Date & Time", question: "Extract month from date in B1", scenario: "B1 = 12/25/2024", answer: "=MONTH(B1)", alternatives: ["=month(b1)"], hint: "=MONTH(date)" },
    { id: "f65", category: "Date & Time", question: "Extract day from date in C1", scenario: "C1 = 12/25/2024", answer: "=DAY(C1)", alternatives: ["=day(c1)"], hint: "=DAY(date)" },
    { id: "f66", category: "Date & Time", question: "Create date for December 25, 2024", scenario: "Need specific date", answer: "=DATE(2024,12,25)", alternatives: ["=date(2024,12,25)"], hint: "=DATE(year, month, day)" },
    { id: "f67", category: "Date & Time", question: "Add 3 months to date in A1", scenario: "A1 = 1/15/2024", answer: "=EDATE(A1,3)", alternatives: ["=edate(a1,3)"], hint: "=EDATE(start_date, months)" },
    { id: "f68", category: "Date & Time", question: "Get last day of month for date in A1", scenario: "A1 = 3/15/2024", answer: "=EOMONTH(A1,0)", alternatives: ["=eomonth(a1,0)"], hint: "=EOMONTH(start_date, months)" },
    { id: "f69", category: "Date & Time", question: "Calculate working days between A1 and B1", scenario: "A1 = 1/1/2024, B1 = 1/31/2024", answer: "=NETWORKDAYS(A1,B1)", alternatives: ["=networkdays(a1,b1)"], hint: "=NETWORKDAYS(start_date, end_date)" },
    { id: "f70", category: "Date & Time", question: "Get day of week for date in A1", scenario: "A1 = 12/25/2024", answer: "=WEEKDAY(A1)", alternatives: ["=weekday(a1)"], hint: "=WEEKDAY(date)" },
    
    // Logical Functions (8 questions)
    { id: "f71", category: "Logical Functions", question: "Check if A1 > 10 AND B1 < 20", scenario: "A1 = 15, B1 = 18", answer: "=AND(A1>10,B1<20)", alternatives: ["=and(a1>10,b1<20)"], hint: "=AND(condition1, condition2)" },
    { id: "f72", category: "Logical Functions", question: "Check if A1 > 100 OR B1 > 100", scenario: "A1 = 50, B1 = 150", answer: "=OR(A1>100,B1>100)", alternatives: ["=or(a1>100,b1>100)"], hint: "=OR(condition1, condition2)" },
    { id: "f73", category: "Logical Functions", question: "Reverse the result of A1 > 50", scenario: "A1 = 75", answer: "=NOT(A1>50)", alternatives: ["=not(a1>50)"], hint: "=NOT(condition)" },
    { id: "f74", category: "Logical Functions", question: "If A1 > 90 return A, if > 80 return B, else C", scenario: "A1 = 85", answer: "=IFS(A1>90,A,A1>80,B,TRUE,C)", alternatives: ["=ifs(a1>90,a,a1>80,b,true,c)", "=IFS(A1>90,\"A\",A1>80,\"B\",TRUE,\"C\")"], hint: "=IFS(condition1, value1, condition2, value2, ...)" },
    { id: "f75", category: "Logical Functions", question: "If A1/B1 gives #N/A error, return 0", scenario: "A1 = 10, B1 might cause #N/A", answer: "=IFNA(A1/B1,0)", alternatives: ["=ifna(a1/b1,0)"], hint: "=IFNA(value, value_if_na)" },
    { id: "f76", category: "Logical Functions", question: "Return TRUE if exactly one of A1>10 or B1>10 is true", scenario: "A1 = 15, B1 = 5", answer: "=XOR(A1>10,B1>10)", alternatives: ["=xor(a1>10,b1>10)"], hint: "=XOR(condition1, condition2)" },
    { id: "f77", category: "Logical Functions", question: "If A1 is blank return N/A, else return A1*2", scenario: "A1 might be empty", answer: "=IF(A1=\"\",N/A,A1*2)", alternatives: ["=if(a1=\"\",n/a,a1*2)", "=IF(A1=\"\",\"N/A\",A1*2)"], hint: "=IF(condition, value_if_true, value_if_false)" },
    { id: "f78", category: "Logical Functions", question: "Check if A1 > 50 AND A1 < 100 AND B1 = Yes", scenario: "A1 = 75, B1 = Yes", answer: "=AND(A1>50,A1<100,B1=Yes)", alternatives: ["=and(a1>50,a1<100,b1=yes)", "=AND(A1>50,A1<100,B1=\"Yes\")"], hint: "=AND(condition1, condition2, condition3)" },
    
    // Math Functions (7 questions)
    { id: "f79", category: "Math Functions", question: "Round A1 up to 2 decimal places", scenario: "A1 = 3.144", answer: "=ROUNDUP(A1,2)", alternatives: ["=roundup(a1,2)"], hint: "=ROUNDUP(number, num_digits)" },
    { id: "f80", category: "Math Functions", question: "Round A1 down to 2 decimal places", scenario: "A1 = 3.148", answer: "=ROUNDDOWN(A1,2)", alternatives: ["=rounddown(a1,2)"], hint: "=ROUNDDOWN(number, num_digits)" },
    { id: "f81", category: "Math Functions", question: "Truncate A1 to 1 decimal place", scenario: "A1 = 5.789", answer: "=TRUNC(A1,1)", alternatives: ["=trunc(a1,1)"], hint: "=TRUNC(number, num_digits)" },
    { id: "f82", category: "Math Functions", question: "Multiply all values in A1:A5", scenario: "A1:A5 has numbers", answer: "=PRODUCT(A1:A5)", alternatives: ["=product(a1:a5)"], hint: "=PRODUCT(number1, number2, ...)" },
    { id: "f83", category: "Math Functions", question: "Get integer quotient of A1 divided by B1", scenario: "A1 = 17, B1 = 5", answer: "=QUOTIENT(A1,B1)", alternatives: ["=quotient(a1,b1)"], hint: "=QUOTIENT(numerator, denominator)" },
    { id: "f84", category: "Math Functions", question: "Get sign of number in A1 (1, 0, or -1)", scenario: "A1 = -25", answer: "=SIGN(A1)", alternatives: ["=sign(a1)"], hint: "=SIGN(number)" },
    { id: "f85", category: "Math Functions", question: "Find greatest common divisor of 12 and 18", scenario: "Need GCD", answer: "=GCD(12,18)", alternatives: ["=gcd(12,18)"], hint: "=GCD(number1, number2, ...)" }
  ];

  const shuffleArray = (array) => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  };

  const normalizeFormula = (formula) => {
    return formula.toLowerCase().replace(/\s+/g, '');
  };

  const startQuiz = (type) => {
    const questions = type === 'mcq' ? mcqQuestions : fillBlankQuestions;
    let selectedQuestions = [];
    
    if (currentUser && userProgress) {
      const categoryProgress = userProgress;
      const weakQuestions = [];
      
      Object.keys(categoryProgress).forEach(category => {
        if (categoryProgress[category].weakQuestions) {
          categoryProgress[category].weakQuestions.forEach(qId => {
            const question = questions.find(q => q.id === qId);
            if (question) weakQuestions.push(question);
          });
        }
      });
      
      const totalAnswered = Object.values(categoryProgress).reduce((sum, cat) => sum + (cat.total || 0), 0);
      const totalCorrect = Object.values(categoryProgress).reduce((sum, cat) => sum + (cat.correct || 0), 0);
      const accuracy = totalAnswered > 0 ? (totalCorrect / totalAnswered) : 1;
      
      let weakQuestionCount = 0;
      if (accuracy < 0.5) weakQuestionCount = 5;
      else if (accuracy < 0.7) weakQuestionCount = 3;
      else if (accuracy < 0.85) weakQuestionCount = 2;
      
      if (weakQuestions.length > 0 && weakQuestionCount > 0) {
        const shuffledWeak = shuffleArray(weakQuestions);
        selectedQuestions = shuffledWeak.slice(0, Math.min(weakQuestionCount, weakQuestions.length));
      }
      
      const remainingCount = 10 - selectedQuestions.length;
      const availableQuestions = questions.filter(q => 
        !selectedQuestions.find(sq => sq.id === q.id)
      );
      const randomQuestions = shuffleArray(availableQuestions).slice(0, remainingCount);
      selectedQuestions = [...selectedQuestions, ...randomQuestions];
      selectedQuestions = shuffleArray(selectedQuestions);
    } else {
      selectedQuestions = shuffleArray(questions).slice(0, 10);
    }
    
    setCurrentQuestions(selectedQuestions);
    setCurrentScreen(type);
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setUserAnswer('');
    setShowResult(false);
    setQuizComplete(false);
    setShowHint(false);
  };

  const handleMCQAnswer = (index) => {
    setSelectedAnswer(index);
    setShowResult(true);
    const isCorrect = index === currentQuestions[currentQuestion].correct;
    if (isCorrect) setScore(score + 1);
    saveProgress(currentQuestions[currentQuestion].category, isCorrect, 1, currentQuestions[currentQuestion].id);
  };

  const handleFillBlankSubmit = () => {
    setShowResult(true);
    const question = currentQuestions[currentQuestion];
    const userNorm = normalizeFormula(userAnswer);
    const correctNorm = normalizeFormula(question.answer);
    const altsNorm = (question.alternatives || []).map(alt => normalizeFormula(alt));
    const isCorrect = userNorm === correctNorm || altsNorm.includes(userNorm);
    if (isCorrect) setScore(score + 1);
    saveProgress(question.category, isCorrect, 1, question.id);
  };

  const handleNext = () => {
    if (currentQuestion < currentQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setUserAnswer('');
      setShowResult(false);
      setShowHint(false);
    } else {
      setQuizComplete(true);
    }
  };

  const handleRestart = () => {
    setCurrentScreen('menu');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (currentScreen === 'landing') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        {/* Navigation */}
        <nav className="bg-white/80 backdrop-blur-sm shadow-md sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-blue-600 to-indigo-600 w-10 h-10 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">ExcelMaster</h1>
            </div>
            <button 
              onClick={() => setCurrentScreen('login')}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Get Started
            </button>
          </div>
        </nav>

        {/* Hero Section */}
        <div className="max-w-6xl mx-auto px-4 py-20">
          <div className="text-center mb-16">
            <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              🚀 Master Excel Like a Pro
            </div>
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Learn Excel with
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"> Interactive Quizzes</span>
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Master 100+ Excel formulas with 193 unique practice questions. Track your progress, focus on weak areas, and become an Excel expert.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => setCurrentScreen('login')}
                className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition shadow-lg hover:shadow-xl"
              >
                Start Learning Free
              </button>
              <button 
                onClick={() => setCurrentScreen('reference')}
                className="bg-white text-blue-600 border-2 border-blue-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition"
              >
                View Formula Guide
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">100+</div>
              <div className="text-gray-600 text-sm">Excel Formulas</div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">193</div>
              <div className="text-gray-600 text-sm">Practice Questions</div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">9</div>
              <div className="text-gray-600 text-sm">Categories</div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="text-3xl font-bold text-orange-600 mb-2">∞</div>
              <div className="text-gray-600 text-sm">Unlimited Practice</div>
            </div>
          </div>

          {/* Features */}
          <div className="mb-20">
            <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Why Choose ExcelMaster?</h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition">
                <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                  <Brain className="w-7 h-7 text-blue-600" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">Adaptive Learning</h4>
                <p className="text-gray-600">Our smart algorithm identifies your weak areas and focuses practice questions where you need improvement most.</p>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition">
                <div className="bg-purple-100 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                  <Target className="w-7 h-7 text-purple-600" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">Two Quiz Modes</h4>
                <p className="text-gray-600">Practice with multiple choice questions or challenge yourself by writing actual Excel formulas from scratch.</p>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition">
                <div className="bg-green-100 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                  <BarChart3 className="w-7 h-7 text-green-600" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">Track Progress</h4>
                <p className="text-gray-600">Monitor your performance across all categories and watch your Excel skills improve over time.</p>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition">
                <div className="bg-orange-100 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                  <FileText className="w-7 h-7 text-orange-600" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">Complete Reference</h4>
                <p className="text-gray-600">Access a comprehensive guide with 100+ formulas, syntax examples, and practical use cases.</p>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition">
                <div className="bg-pink-100 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                  <Zap className="w-7 h-7 text-pink-600" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">Instant Feedback</h4>
                <p className="text-gray-600">Get immediate feedback on your answers with detailed explanations to accelerate your learning.</p>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition">
                <div className="bg-indigo-100 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                  <Clock className="w-7 h-7 text-indigo-600" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">Learn at Your Pace</h4>
                <p className="text-gray-600">No time limits or pressure. Practice whenever you want and as much as you need to master Excel.</p>
              </div>
            </div>
          </div>

          {/* Categories */}
          <div className="mb-20">
            <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Master Every Excel Category</h3>
            <div className="grid md:grid-cols-3 gap-4">
              {['Filters', 'Built-in Functions', 'Data Lookup Functions', 'Pivot Tables', 'Data Visualizations', 'Text Functions', 'Date & Time', 'Logical Functions', 'Math Functions'].map((category, index) => (
                <div key={index} className="bg-white rounded-lg shadow p-4 border-l-4 border-blue-600 hover:shadow-md transition">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-blue-600" />
                    <span className="font-semibold text-gray-800">{category}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-3xl shadow-2xl p-12 text-center text-white">
            <Award className="w-16 h-16 mx-auto mb-6 opacity-90" />
            <h3 className="text-4xl font-bold mb-4">Ready to Become an Excel Expert?</h3>
            <p className="text-xl mb-8 opacity-90">Join thousands of learners mastering Excel formulas today</p>
            <button 
              onClick={() => setCurrentScreen('login')}
              className="bg-white text-blue-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition shadow-lg inline-flex items-center gap-2"
            >
              <TrendingUp className="w-5 h-5" />
              Start Learning Now - It's Free
            </button>
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 mt-20">
          <div className="max-w-6xl mx-auto px-4 py-8 text-center text-gray-600">
            <p className="mb-2">© 2024 ExcelMaster. All rights reserved.</p>
            <p className="text-sm">Master Excel formulas through interactive learning</p>
          </div>
        </footer>
      </div>
    );
  }

  if (currentScreen === 'login') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
          <button 
            onClick={() => setCurrentScreen('landing')}
            className="text-gray-500 hover:text-gray-700 mb-4 flex items-center gap-2 text-sm"
          >
            ← Back to Home
          </button>
          
          <div className="text-center mb-8">
            <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="w-10 h-10 text-blue-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">{isSignup ? 'Create Account' : 'Welcome Back'}</h1>
            <p className="text-gray-600">{isSignup ? 'Sign up to track your progress' : 'Login to continue learning'}</p>
          </div>

          {authError && (
            <div className="mb-4 p-3 bg-red-50 border-l-4 border-red-500 rounded">
              <p className="text-sm text-red-700 font-semibold">{authError}</p>
            </div>
          )}

          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Username</label>
              <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Enter username" className="w-full p-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500" />
            </div>
            {isSignup && (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter email" className="w-full p-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500" />
              </div>
            )}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter password" className="w-full p-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500" onKeyPress={(e) => e.key === 'Enter' && handleAuth()} />
            </div>
          </div>

          <button onClick={handleAuth} className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold text-lg hover:bg-blue-700 transition mb-4">{isSignup ? 'Sign Up' : 'Login'}</button>
          <div className="text-center mb-4">
            <button onClick={toggleAuthMode} className="text-blue-600 hover:underline text-sm">{isSignup ? 'Already have an account? Login' : 'Don\'t have an account? Sign up'}</button>
          </div>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-300"></div></div>
            <div className="relative flex justify-center text-sm"><span className="px-2 bg-white text-gray-500">OR</span></div>
          </div>

          <button onClick={() => { setCurrentUser(null); setCurrentScreen('menu'); setAuthError(''); }} className="w-full bg-gray-100 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-200 transition">Continue as Guest</button>
          <p className="text-xs text-center text-gray-500 mt-2">Note: Progress will not be saved</p>
        </div>
      </div>
    );
  }

  if (currentScreen === 'menu') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4">
        <div className="max-w-5xl mx-auto pt-8">
          <div className="bg-white rounded-2xl shadow-lg p-4 mb-6">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="bg-blue-100 w-10 h-10 rounded-full flex items-center justify-center"><User className="w-5 h-5 text-blue-600" /></div>
                <span className="font-semibold text-gray-800">{currentUser ? currentUser : 'Guest User'}</span>
              </div>
              {currentUser ? (
                <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition"><LogOut className="w-4 h-4" />Logout</button>
              ) : (
                <button onClick={() => setCurrentScreen('login')} className="flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition"><User className="w-4 h-4" />Login / Sign Up</button>
              )}
            </div>
          </div>

          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Learn Excel</h1>
            <p className="text-lg text-gray-600">Master 100+ formulas with 193 unique practice questions</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <button onClick={() => startQuiz('mcq')} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transform hover:scale-105 transition-all">
              <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3"><BookOpen className="w-7 h-7 text-blue-600" /></div>
              <h2 className="text-lg font-bold text-gray-800 mb-2">Multiple Choice</h2>
              <p className="text-sm text-gray-600 mb-2">Choose correct answers</p>
              <div className="text-xs text-gray-500">10 Questions per quiz</div>
            </button>

            <button onClick={() => startQuiz('fillblank')} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transform hover:scale-105 transition-all">
              <div className="bg-purple-100 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3"><Edit3 className="w-7 h-7 text-purple-600" /></div>
              <h2 className="text-lg font-bold text-gray-800 mb-2">Formula Challenge</h2>
              <p className="text-sm text-gray-600 mb-2">Write Excel formulas</p>
              <div className="text-xs text-gray-500">10 Questions per quiz</div>
            </button>

            <button onClick={() => setCurrentScreen('reference')} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transform hover:scale-105 transition-all">
              <div className="bg-green-100 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3"><FileText className="w-7 h-7 text-green-600" /></div>
              <h2 className="text-lg font-bold text-gray-800 mb-2">Formula Reference</h2>
              <p className="text-sm text-gray-600 mb-2">Complete guide</p>
              <div className="text-xs text-gray-500">100+ Formulas</div>
            </button>

            <button onClick={() => setCurrentScreen('progress')} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transform hover:scale-105 transition-all">
              <div className="bg-orange-100 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3"><BarChart3 className="w-7 h-7 text-orange-600" /></div>
              <h2 className="text-lg font-bold text-gray-800 mb-2">Your Progress</h2>
              <p className="text-sm text-gray-600 mb-2">Track performance</p>
              <div className="text-xs text-gray-500">{currentUser ? 'View Stats' : 'Login Required'}</div>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const formulaReference = [
    {
      category: "Logical & Conditional",
      formulas: [
        { name: "IF", syntax: "=IF(condition, value_if_true, value_if_false)", description: "Returns one value if condition is true, another if false", example: "=IF(A1>10, High, Low)" },
        { name: "AND", syntax: "=AND(condition1, condition2, ...)", description: "Returns TRUE if all conditions are true", example: "=AND(A1>5, B1<10)" },
        { name: "OR", syntax: "=OR(condition1, condition2, ...)", description: "Returns TRUE if any condition is true", example: "=OR(A1>100, B1>100)" },
        { name: "NOT", syntax: "=NOT(condition)", description: "Reverses the logic of a condition", example: "=NOT(A1>10)" },
        { name: "XOR", syntax: "=XOR(condition1, condition2, ...)", description: "Returns TRUE if odd number of conditions are true", example: "=XOR(A1>5, B1>5)" },
        { name: "IFS", syntax: "=IFS(condition1, value1, condition2, value2, ...)", description: "Checks multiple conditions and returns first true result", example: "=IFS(A1>90, A, A1>80, B)" },
        { name: "IFERROR", syntax: "=IFERROR(value, value_if_error)", description: "Returns value if no error, otherwise returns specified value", example: "=IFERROR(A1/B1, 0)" },
        { name: "IFNA", syntax: "=IFNA(value, value_if_na)", description: "Returns value if not NA error", example: "=IFNA(VLOOKUP(A1,B:C,2,0), Not Found)" }
      ]
    },
    {
      category: "Counting & Summing",
      formulas: [
        { name: "COUNT", syntax: "=COUNT(range)", description: "Counts cells containing numbers", example: "=COUNT(A1:A10)" },
        { name: "COUNTA", syntax: "=COUNTA(range)", description: "Counts all non-empty cells", example: "=COUNTA(A1:A10)" },
        { name: "COUNTBLANK", syntax: "=COUNTBLANK(range)", description: "Counts empty cells", example: "=COUNTBLANK(A1:A10)" },
        { name: "COUNTIF", syntax: "=COUNTIF(range, criteria)", description: "Counts cells meeting a condition", example: "=COUNTIF(A1:A10, >50)" },
        { name: "COUNTIFS", syntax: "=COUNTIFS(range1, criteria1, range2, criteria2, ...)", description: "Counts cells meeting multiple conditions", example: "=COUNTIFS(A1:A10, >50, B1:B10, <100)" },
        { name: "SUM", syntax: "=SUM(range)", description: "Adds all numbers in a range", example: "=SUM(A1:A10)" },
        { name: "SUMIF", syntax: "=SUMIF(range, criteria, sum_range)", description: "Sums cells meeting a condition", example: "=SUMIF(A1:A10, >50, B1:B10)" },
        { name: "SUMIFS", syntax: "=SUMIFS(sum_range, range1, criteria1, range2, criteria2, ...)", description: "Sums cells meeting multiple conditions", example: "=SUMIFS(C1:C10, A1:A10, >50, B1:B10, <100)" },
        { name: "SUMPRODUCT", syntax: "=SUMPRODUCT(array1, array2, ...)", description: "Multiplies corresponding components and returns sum", example: "=SUMPRODUCT(A1:A5, B1:B5)" },
        { name: "SUBTOTAL", syntax: "=SUBTOTAL(function_num, ref1, ...)", description: "Returns subtotal ignoring filtered rows", example: "=SUBTOTAL(9, A1:A10)" }
      ]
    },
    {
      category: "Averaging & Statistics",
      formulas: [
        { name: "AVERAGE", syntax: "=AVERAGE(range)", description: "Calculates the mean of numbers", example: "=AVERAGE(A1:A10)" },
        { name: "AVERAGEIF", syntax: "=AVERAGEIF(range, criteria, average_range)", description: "Averages cells meeting a condition", example: "=AVERAGEIF(A1:A10, >50, B1:B10)" },
        { name: "AVERAGEIFS", syntax: "=AVERAGEIFS(average_range, range1, criteria1, range2, criteria2, ...)", description: "Averages cells meeting multiple conditions", example: "=AVERAGEIFS(C1:C10, A1:A10, >50)" },
        { name: "MEDIAN", syntax: "=MEDIAN(range)", description: "Returns the middle value", example: "=MEDIAN(A1:A10)" },
        { name: "MODE", syntax: "=MODE(range)", description: "Returns most frequently occurring value", example: "=MODE(A1:A10)" },
        { name: "MAX", syntax: "=MAX(range)", description: "Returns largest value", example: "=MAX(A1:A10)" },
        { name: "MIN", syntax: "=MIN(range)", description: "Returns smallest value", example: "=MIN(A1:A10)" },
        { name: "LARGE", syntax: "=LARGE(range, k)", description: "Returns kth largest value", example: "=LARGE(A1:A10, 2)" },
        { name: "SMALL", syntax: "=SMALL(range, k)", description: "Returns kth smallest value", example: "=SMALL(A1:A10, 2)" },
        { name: "STDEV", syntax: "=STDEV(range)", description: "Calculates standard deviation", example: "=STDEV(A1:A10)" },
        { name: "VAR", syntax: "=VAR(range)", description: "Calculates variance", example: "=VAR(A1:A10)" }
      ]
    },
    {
      category: "Text Functions",
      formulas: [
        { name: "LEFT", syntax: "=LEFT(text, num_chars)", description: "Extracts characters from the left", example: "=LEFT(A1, 5)" },
        { name: "RIGHT", syntax: "=RIGHT(text, num_chars)", description: "Extracts characters from the right", example: "=RIGHT(A1, 3)" },
        { name: "MID", syntax: "=MID(text, start_position, num_chars)", description: "Extracts characters from the middle", example: "=MID(A1, 3, 5)" },
        { name: "LEN", syntax: "=LEN(text)", description: "Returns the length of text", example: "=LEN(A1)" },
        { name: "CONCATENATE", syntax: "=CONCATENATE(text1, text2, ...)", description: "Joins multiple text strings", example: "=CONCATENATE(A1, B1)" },
        { name: "CONCAT", syntax: "=CONCAT(text1, text2, ...)", description: "Modern version of CONCATENATE", example: "=CONCAT(A1:C1)" },
        { name: "TEXTJOIN", syntax: "=TEXTJOIN(delimiter, ignore_empty, text1, ...)", description: "Joins text with a delimiter", example: "=TEXTJOIN(, , TRUE, A1:A5)" },
        { name: "SUBSTITUTE", syntax: "=SUBSTITUTE(text, old_text, new_text, instance)", description: "Replaces text with new text", example: "=SUBSTITUTE(A1, old, new)" },
        { name: "REPLACE", syntax: "=REPLACE(old_text, start_pos, num_chars, new_text)", description: "Replaces part of text at position", example: "=REPLACE(A1, 1, 3, ABC)" },
        { name: "TRIM", syntax: "=TRIM(text)", description: "Removes extra spaces", example: "=TRIM(A1)" },
        { name: "UPPER", syntax: "=UPPER(text)", description: "Converts text to uppercase", example: "=UPPER(A1)" },
        { name: "LOWER", syntax: "=LOWER(text)", description: "Converts text to lowercase", example: "=LOWER(A1)" },
        { name: "PROPER", syntax: "=PROPER(text)", description: "Capitalizes first letter of each word", example: "=PROPER(A1)" },
        { name: "FIND", syntax: "=FIND(find_text, within_text, start_pos)", description: "Finds text position (case-sensitive)", example: "=FIND(abc, A1)" },
        { name: "SEARCH", syntax: "=SEARCH(find_text, within_text, start_pos)", description: "Finds text position (not case-sensitive)", example: "=SEARCH(abc, A1)" },
        { name: "TEXT", syntax: "=TEXT(value, format_text)", description: "Formats number as text", example: "=TEXT(A1, 0.00)" },
        { name: "VALUE", syntax: "=VALUE(text)", description: "Converts text to number", example: "=VALUE(123)" },
        { name: "CHAR", syntax: "=CHAR(number)", description: "Returns character from ASCII code", example: "=CHAR(65)" },
        { name: "CODE", syntax: "=CODE(text)", description: "Returns ASCII code of first character", example: "=CODE(A)" }
      ]
    },
    {
      category: "Lookup & Reference",
      formulas: [
        { name: "VLOOKUP", syntax: "=VLOOKUP(lookup_value, table_array, col_index, range_lookup)", description: "Vertical lookup - searches first column", example: "=VLOOKUP(A1, B1:D10, 3, FALSE)" },
        { name: "HLOOKUP", syntax: "=HLOOKUP(lookup_value, table_array, row_index, range_lookup)", description: "Horizontal lookup - searches first row", example: "=HLOOKUP(A1, B1:F5, 3, FALSE)" },
        { name: "XLOOKUP", syntax: "=XLOOKUP(lookup_value, lookup_array, return_array, if_not_found)", description: "Modern lookup function (Excel 365+)", example: "=XLOOKUP(A1, B1:B10, C1:C10)" },
        { name: "INDEX", syntax: "=INDEX(array, row_num, column_num)", description: "Returns value at specific position", example: "=INDEX(A1:C10, 5, 2)" },
        { name: "MATCH", syntax: "=MATCH(lookup_value, lookup_array, match_type)", description: "Returns position of value in range", example: "=MATCH(A1, B1:B10, 0)" },
        { name: "OFFSET", syntax: "=OFFSET(reference, rows, cols, height, width)", description: "Returns reference offset from starting point", example: "=OFFSET(A1, 2, 3)" },
        { name: "INDIRECT", syntax: "=INDIRECT(ref_text, a1)", description: "Returns reference specified by text", example: "=INDIRECT(A & B1)" },
        { name: "CHOOSE", syntax: "=CHOOSE(index_num, value1, value2, ...)", description: "Returns value from list based on index", example: "=CHOOSE(2, Red, Blue, Green)" },
        { name: "LOOKUP", syntax: "=LOOKUP(lookup_value, lookup_vector, result_vector)", description: "Looks up value in one-row or one-column range", example: "=LOOKUP(A1, B1:B10, C1:C10)" }
      ]
    },
    {
      category: "Math Functions",
      formulas: [
        { name: "ROUND", syntax: "=ROUND(number, num_digits)", description: "Rounds to specified digits", example: "=ROUND(A1, 2)" },
        { name: "ROUNDUP", syntax: "=ROUNDUP(number, num_digits)", description: "Rounds up away from zero", example: "=ROUNDUP(A1, 2)" },
        { name: "ROUNDDOWN", syntax: "=ROUNDDOWN(number, num_digits)", description: "Rounds down toward zero", example: "=ROUNDDOWN(A1, 2)" },
        { name: "INT", syntax: "=INT(number)", description: "Rounds down to nearest integer", example: "=INT(5.7)" },
        { name: "TRUNC", syntax: "=TRUNC(number, num_digits)", description: "Truncates to specified decimals", example: "=TRUNC(5.789, 2)" },
        { name: "ABS", syntax: "=ABS(number)", description: "Returns absolute value", example: "=ABS(-45)" },
        { name: "SQRT", syntax: "=SQRT(number)", description: "Returns square root", example: "=SQRT(16)" },
        { name: "POWER", syntax: "=POWER(number, power)", description: "Raises number to power", example: "=POWER(2, 3)" },
        { name: "MOD", syntax: "=MOD(number, divisor)", description: "Returns remainder after division", example: "=MOD(10, 3)" },
        { name: "PI", syntax: "=PI()", description: "Returns value of pi", example: "=PI()" },
        { name: "RAND", syntax: "=RAND()", description: "Random number between 0 and 1", example: "=RAND()" },
        { name: "RANDBETWEEN", syntax: "=RANDBETWEEN(bottom, top)", description: "Random integer between two numbers", example: "=RANDBETWEEN(1, 100)" },
        { name: "PRODUCT", syntax: "=PRODUCT(number1, number2, ...)", description: "Multiplies all numbers", example: "=PRODUCT(A1:A5)" },
        { name: "QUOTIENT", syntax: "=QUOTIENT(numerator, denominator)", description: "Returns integer portion of division", example: "=QUOTIENT(10, 3)" },
        { name: "SIGN", syntax: "=SIGN(number)", description: "Returns sign of number (1, 0, or -1)", example: "=SIGN(-5)" },
        { name: "GCD", syntax: "=GCD(number1, number2, ...)", description: "Returns greatest common divisor", example: "=GCD(12, 18)" },
        { name: "LCM", syntax: "=LCM(number1, number2, ...)", description: "Returns least common multiple", example: "=LCM(4, 6)" }
      ]
    },
    {
      category: "Date & Time",
      formulas: [
        { name: "TODAY", syntax: "=TODAY()", description: "Returns current date", example: "=TODAY()" },
        { name: "NOW", syntax: "=NOW()", description: "Returns current date and time", example: "=NOW()" },
        { name: "DATE", syntax: "=DATE(year, month, day)", description: "Creates date from year, month, day", example: "=DATE(2024, 12, 25)" },
        { name: "TIME", syntax: "=TIME(hour, minute, second)", description: "Creates time from hour, minute, second", example: "=TIME(14, 30, 0)" },
        { name: "YEAR", syntax: "=YEAR(date)", description: "Extracts year from date", example: "=YEAR(A1)" },
        { name: "MONTH", syntax: "=MONTH(date)", description: "Extracts month from date", example: "=MONTH(A1)" },
        { name: "DAY", syntax: "=DAY(date)", description: "Extracts day from date", example: "=DAY(A1)" },
        { name: "WEEKDAY", syntax: "=WEEKDAY(date, return_type)", description: "Returns day of week as number", example: "=WEEKDAY(A1)" },
        { name: "WEEKNUM", syntax: "=WEEKNUM(date, return_type)", description: "Returns week number of year", example: "=WEEKNUM(A1)" },
        { name: "DATEDIF", syntax: "=DATEDIF(start_date, end_date, unit)", description: "Calculates difference between dates", example: "=DATEDIF(A1, B1, Y)" },
        { name: "EDATE", syntax: "=EDATE(start_date, months)", description: "Returns date months before/after", example: "=EDATE(A1, 3)" },
        { name: "EOMONTH", syntax: "=EOMONTH(start_date, months)", description: "Returns last day of month", example: "=EOMONTH(A1, 0)" },
        { name: "NETWORKDAYS", syntax: "=NETWORKDAYS(start_date, end_date, holidays)", description: "Returns working days between dates", example: "=NETWORKDAYS(A1, B1)" },
        { name: "WORKDAY", syntax: "=WORKDAY(start_date, days, holidays)", description: "Returns date after working days", example: "=WORKDAY(A1, 10)" }
      ]
    },
    {
      category: "Financial Functions",
      formulas: [
        { name: "PMT", syntax: "=PMT(rate, nper, pv, fv, type)", description: "Calculates loan payment", example: "=PMT(5%/12, 360, 200000)" },
        { name: "FV", syntax: "=FV(rate, nper, pmt, pv, type)", description: "Calculates future value", example: "=FV(6%/12, 120, -100)" },
        { name: "PV", syntax: "=PV(rate, nper, pmt, fv, type)", description: "Calculates present value", example: "=PV(8%/12, 240, -1000)" },
        { name: "NPV", syntax: "=NPV(rate, value1, value2, ...)", description: "Calculates net present value", example: "=NPV(10%, B1:B5)" },
        { name: "IRR", syntax: "=IRR(values, guess)", description: "Calculates internal rate of return", example: "=IRR(A1:A6)" }
      ]
    },
    {
      category: "Wildcards & Pattern Matching",
      formulas: [
        { name: "* Asterisk", syntax: "Use in criteria: *text*", description: "Matches any number of characters", example: "=COUNTIF(A1:A10, *apple*)" },
        { name: "? Question Mark", syntax: "Use in criteria: ?text", description: "Matches exactly one character", example: "=COUNTIF(A1:A10, ca?) matches cat, car, cap" },
        { name: "~ Tilde", syntax: "Use before wildcard: ~* or ~?", description: "Escapes wildcards to search for literal * or ?", example: "=COUNTIF(A1:A10, ~*)" },
        { name: "Starts With", syntax: "text*", description: "Finds cells starting with text", example: "=SUMIF(A1:A10, Sales*, B1:B10)" },
        { name: "Ends With", syntax: "*text", description: "Finds cells ending with text", example: "=COUNTIF(A1:A10, *2024)" },
        { name: "Contains", syntax: "*text*", description: "Finds cells containing text anywhere", example: "=AVERAGEIF(A1:A10, *manager*, B1:B10)" },
        { name: "Exact Length", syntax: "??? (one ? per char)", description: "Matches text of exact length", example: "=COUNTIF(A1:A10, ???) counts 3-char cells" },
        { name: "Pattern Match", syntax: "a?c*", description: "Combines wildcards for complex patterns", example: "=COUNTIF(A1:A10, a?c*)" },
        { name: "Not Equal", syntax: "<>text", description: "Finds cells not equal to text", example: "=COUNTIF(A1:A10, <>Complete)" },
        { name: "Greater/Less", syntax: ">50 or <100", description: "Compares numeric values", example: "=SUMIF(A1:A10, >50)" }
      ]
    }
  ];

  if (currentScreen === 'reference') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-teal-50 p-4">
        <div className="max-w-5xl mx-auto pt-8">
          <div className="bg-white rounded-2xl shadow-lg p-4 mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button onClick={() => setCurrentScreen('menu')} className="p-2 rounded-lg bg-blue-600 hover:bg-blue-700 transition" title="Go to Main Menu">
                  <Home className="w-5 h-5 text-white" />
                </button>
                <h1 className="text-2xl font-bold text-gray-800">Excel Formula Reference</h1>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-sm text-gray-600">100+ Formulas</div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {formulaReference.map((category, catIndex) => (
              <div key={catIndex} className="bg-white rounded-xl shadow-lg p-4">
                <h2 className="text-xl font-bold text-gray-800 mb-3 pb-2 border-b-2 border-green-200">{category.category}</h2>
                <div className="space-y-3">
                  {category.formulas.map((formula, formIndex) => (
                    <div key={formIndex} className="bg-gradient-to-r from-green-50 to-teal-50 rounded-lg p-3 hover:shadow-md transition">
                      <div className="flex items-start gap-2">
                        <div className="bg-green-600 text-white px-2 py-1 rounded font-bold text-xs min-w-fit">{formula.name}</div>
                        <div className="flex-1">
                          <p className="font-mono text-xs text-gray-700 mb-1 bg-white p-2 rounded border border-green-200">{formula.syntax}</p>
                          <p className="text-sm text-gray-600 mb-1">{formula.description}</p>
                          <div className="bg-yellow-50 border-l-2 border-yellow-400 p-2 rounded">
                            <p className="text-xs text-gray-700"><span className="font-semibold text-yellow-800">Ex: </span><span className="font-mono">{formula.example}</span></p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pb-6 text-center">
            <button onClick={() => setCurrentScreen('menu')} className="bg-green-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-700 transition inline-flex items-center gap-2">
              <Home className="w-5 h-5" />
              Back to Main Menu
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (currentScreen === 'progress') {
    if (!currentUser) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center">
            <div className="bg-orange-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4"><BarChart3 className="w-10 h-10 text-orange-600" /></div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Progress Tracking Unavailable</h2>
            <p className="text-gray-600 mb-6">You need to create an account or login to track your progress.</p>
            <div className="space-y-3">
              <button onClick={() => setCurrentScreen('login')} className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition">Login / Sign Up</button>
              <button onClick={handleRestart} className="w-full bg-gray-100 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-200 transition">Back to Menu</button>
            </div>
          </div>
        </div>
      );
    }

    const categories = ['Filters', 'Built-in Functions', 'Data Lookup Functions', 'Pivot Tables', 'Data Visualizations', 'Text Functions', 'Date & Time', 'Logical Functions', 'Math Functions'];
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-4">
        <div className="max-w-4xl mx-auto pt-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button onClick={handleRestart} className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition"><Home className="w-5 h-5 text-gray-600" /></button>
                <h1 className="text-3xl font-bold text-gray-800">Your Progress</h1>
              </div>
              <div className="text-sm text-gray-600">100+ Formulas</div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Performance by Category</h2>
            <div className="space-y-4">
              {categories.map((category, index) => {
                const progress = userProgress[category] || { correct: 0, total: 0 };
                const percentage = progress.total > 0 ? Math.round((progress.correct / progress.total) * 100) : 0;
                
                return (
                  <div key={index} className="bg-gray-50 rounded-xl p-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold text-gray-800">{category}</span>
                      <span className="text-sm text-gray-600">{progress.correct} / {progress.total} correct</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 bg-gray-200 rounded-full h-3">
                        <div className={`h-3 rounded-full transition-all ${percentage >= 80 ? 'bg-green-500' : percentage >= 60 ? 'bg-blue-500' : percentage >= 40 ? 'bg-yellow-500' : 'bg-red-500'}`} style={{ width: `${percentage}%` }}></div>
                      </div>
                      <span className="font-bold text-lg min-w-[60px] text-right">{percentage}%</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {Object.keys(userProgress).length === 0 && (
              <div className="text-center py-12 text-gray-500">
                <BarChart3 className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg">No progress yet. Start taking quizzes!</p>
              </div>
            )}
          </div>

          <div className="mt-6 text-center">
            <button onClick={handleRestart} className="bg-purple-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-purple-700 transition inline-flex items-center gap-2"><Home className="w-5 h-5" />Back to Menu</button>
          </div>
        </div>
      </div>
    );
  }

  if (quizComplete) {
    const percentage = Math.round((score / currentQuestions.length) * 100);
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center">
          <Trophy className="w-20 h-20 mx-auto text-yellow-500 mb-4" />
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Quiz Complete!</h2>
          <div className="text-6xl font-bold text-blue-600 mb-2">{percentage}%</div>
          <p className="text-xl text-gray-600 mb-6">You scored {score} out of {currentQuestions.length}</p>
          <button onClick={handleRestart} className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition flex items-center justify-center gap-2 mx-auto"><Home className="w-5 h-5" />Back to Menu</button>
        </div>
      </div>
    );
  }

  const question = currentQuestions[currentQuestion];

  if (currentScreen === 'mcq') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-4">
        <div className="max-w-3xl mx-auto pt-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-3">
                <button onClick={handleRestart} className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition"><Home className="w-5 h-5 text-gray-600" /></button>
                <button onClick={() => startQuiz('mcq')} className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition"><RotateCcw className="w-5 h-5 text-gray-600" /></button>
              </div>
              <h1 className="text-2xl font-bold text-gray-800">Multiple Choice</h1>
              <div className="text-right">
                <div className="text-sm text-gray-500">Score</div>
                <div className="text-2xl font-bold text-blue-600">{score}/{currentQuestions.length}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex-1 bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full transition-all" style={{ width: `${((currentQuestion + 1) / currentQuestions.length) * 100}%` }}></div>
              </div>
              <span className="text-sm font-semibold text-gray-600">{currentQuestion + 1}/{currentQuestions.length}</span>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="inline-block bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-semibold mb-4">{question.category}</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-8">{question.question}</h2>

            <div className="space-y-3 mb-8">
              {question.options.map((option, index) => {
                const isSelected = selectedAnswer === index;
                const isCorrect = index === question.correct;
                const showCorrect = showResult && isCorrect;
                const showIncorrect = showResult && isSelected && !isCorrect;

                return (
                  <button key={index} onClick={() => !showResult && handleMCQAnswer(index)} disabled={showResult} className={`w-full text-left p-4 rounded-xl font-medium transition-all ${showCorrect ? 'bg-green-100 border-2 border-green-500 text-green-800' : showIncorrect ? 'bg-red-100 border-2 border-red-500 text-red-800' : isSelected ? 'bg-blue-100 border-2 border-blue-500' : 'bg-gray-50 border-2 border-gray-200 hover:bg-gray-100'} ${showResult ? 'cursor-not-allowed' : 'cursor-pointer'}`}>
                    <div className="flex items-center justify-between">
                      <span>{option}</span>
                      {showCorrect && <CheckCircle className="w-6 h-6 text-green-600" />}
                      {showIncorrect && <XCircle className="w-6 h-6 text-red-600" />}
                    </div>
                  </button>
                );
              })}
            </div>

            {showResult && (
              <button onClick={handleNext} className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition">{currentQuestion < currentQuestions.length - 1 ? 'Next Question' : 'See Results'}</button>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (currentScreen === 'fillblank') {
    const userNorm = normalizeFormula(userAnswer);
    const correctNorm = normalizeFormula(question.answer);
    const altsNorm = (question.alternatives || []).map(alt => normalizeFormula(alt));
    const isCorrect = showResult && (userNorm === correctNorm || altsNorm.includes(userNorm));

    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-4">
        <div className="max-w-3xl mx-auto pt-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-3">
                <button onClick={handleRestart} className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition"><Home className="w-5 h-5 text-gray-600" /></button>
                <button onClick={() => startQuiz('fillblank')} className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition"><RotateCcw className="w-5 h-5 text-gray-600" /></button>
              </div>
              <h1 className="text-2xl font-bold text-gray-800">Formula Challenge</h1>
              <div className="text-right">
                <div className="text-sm text-gray-500">Score</div>
                <div className="text-2xl font-bold text-purple-600">{score}/{currentQuestions.length}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex-1 bg-gray-200 rounded-full h-2">
                <div className="bg-purple-600 h-2 rounded-full transition-all" style={{ width: `${((currentQuestion + 1) / currentQuestions.length) * 100}%` }}></div>
              </div>
              <span className="text-sm font-semibold text-gray-600">{currentQuestion + 1}/{currentQuestions.length}</span>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="inline-block bg-purple-100 text-purple-700 px-4 py-1 rounded-full text-sm font-semibold mb-4">{question.category}</div>
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6 rounded">
              <p className="text-sm font-semibold text-blue-800 mb-1">Scenario:</p>
              <p className="text-blue-900">{question.scenario}</p>
            </div>
            
            <div className="flex items-start justify-between gap-4 mb-6">
              <h2 className="text-xl font-bold text-gray-800 flex-1">{question.question}</h2>
              
              {!showHint ? (
                <button 
                  onClick={() => setShowHint(true)} 
                  className="bg-yellow-100 border-2 border-yellow-400 text-yellow-800 px-4 py-2 rounded-lg font-semibold hover:bg-yellow-200 transition inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <span className="text-lg">💡</span> Show Hint
                </button>
              ) : null}
            </div>
            
            {showHint && (
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6 rounded relative">
                <button 
                  onClick={() => setShowHint(false)}
                  className="absolute top-2 right-2 text-yellow-700 hover:text-yellow-900 font-bold text-xl leading-none w-6 h-6 flex items-center justify-center rounded hover:bg-yellow-200 transition"
                  title="Close hint"
                >
                  ×
                </button>
                <p className="text-sm font-semibold text-yellow-800 mb-1">Hint:</p>
                <p className="text-yellow-900 text-sm font-mono pr-8">{question.hint}</p>
              </div>
            )}

            <div className="mb-8">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Your Formula:</label>
              <input type="text" value={userAnswer} onChange={(e) => setUserAnswer(e.target.value)} disabled={showResult} placeholder="Type formula (case insensitive)" className={`w-full p-4 text-lg font-mono border-2 rounded-xl focus:outline-none transition ${showResult ? isCorrect ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50' : 'border-gray-300 focus:border-purple-500'}`} onKeyPress={(e) => e.key === 'Enter' && !showResult && userAnswer.trim() && handleFillBlankSubmit()} />
              <p className="text-xs text-gray-500 mt-2">💡 Tip: Case and spacing don't matter - =SUM(A1:A10) and =sum(a1:a10) are both correct</p>
              
              {showResult && (
                <div className={`mt-4 p-4 rounded-xl ${isCorrect ? 'bg-green-100' : 'bg-red-100'}`}>
                  <div className="flex items-center gap-2 mb-2">
                    {isCorrect ? <CheckCircle className="w-6 h-6 text-green-600" /> : <XCircle className="w-6 h-6 text-red-600" />}
                    <span className={`font-semibold ${isCorrect ? 'text-green-800' : 'text-red-800'}`}>{isCorrect ? 'Correct!' : 'Incorrect'}</span>
                  </div>
                  {!isCorrect && (
                    <div>
                      <p className="text-gray-700 mb-2">Correct formula:</p>
                      <p className="font-mono font-bold text-green-700 bg-white p-3 rounded border-2 border-green-300">{question.answer}</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {!showResult ? (
              <button onClick={handleFillBlankSubmit} disabled={!userAnswer.trim()} className="w-full bg-purple-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-purple-700 transition disabled:bg-gray-300">Submit</button>
            ) : (
              <button onClick={handleNext} className="w-full bg-purple-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-purple-700 transition">{currentQuestion < currentQuestions.length - 1 ? 'Next' : 'Results'}</button>
            )}
          </div>
        </div>
      </div>
    );
  }
};

export default ExcelQuizApp;