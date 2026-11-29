const statuses = [
    { value: "Open", label: "פתוחה" },
    { value: "InProgress", label: "בטיפול" },
    { value: "Closed", label: "סגורה" }
];
const priorities = [
    { value: "Low", label: "נמוכה" },
    { value: "Medium", label: "בינונית" },
    { value: "High", label: "גבוהה" }
];
const filterOption =[
    {name:"status",label:"סטטוס",options:statuses},
    { name: "priority", label: "דחיפות", options: priorities }
]
const searchOption=[
    {name:"Title",label:"כותרת"}
]
export { statuses, priorities,filterOption,searchOption };