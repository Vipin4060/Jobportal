import React, { useEffect, useState } from 'react'
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { useDispatch } from 'react-redux';
import { setSearchedQuery } from '@/redux/jobSlice';

const filterData = [
  {
    filterType: "location",
    array: ['Delhi NCR','Lucknow','Gurugram','Mumbai','Hyderabad','Noida']
  },
  {
    filterType:"Industry",
    array:['Frontend Developer','Backend Developer','Full Stack Developer','QA']
  },
  {
    filterType:"Salary",
    array:['0-40k','50-90k','1-2LPA','15-30LPA']
  }
]


const FilterCard = () => {
  const [selectedValue,setSelectedValue]=useState('');
  const dispatch=useDispatch();
  const changeHandler=(value)=>{
    setSelectedValue(value);
  }

  useEffect(()=>{
    dispatch(setSearchedQuery(selectedValue));
  },[selectedValue])
  return (
    <div className="w-full bg-white p-4 rounded-md shadow">
      <h1 className="font-bold text-lg">Filter Jobs</h1>
      <hr className="mt-3"/>

      {
        filterData.map((data, index) => (
          <div key={index} className="mb-4">
            <h1 className="font-bold text-lg mb-1">{data.filterType}</h1>

            <RadioGroup value={selectedValue} onValueChange={changeHandler}>
              {
                data.array.map((item, idx) => {
                   const itemId=`id${index}-${idx}`;
                   return (
                  <div key={idx} className="flex items-center space-x-2 mb-0">
                    <RadioGroupItem value={item} id={itemId} className="data-[state=checked]:bg-blue-500 data-[state=checked]:border-blue-500"/>
                    <Label htmlFor={itemId}>{item}</Label>
                  </div>
                )})
              }
            </RadioGroup>
          </div>
            
        ))
      
      }
    </div>
  )
}
export default FilterCard;