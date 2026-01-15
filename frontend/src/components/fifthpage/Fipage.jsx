import React from 'react'

function Fipage() {
    const info1 =["Add groups and friends","Split expenses, record debts","Equal or unequal splits","Split by % or shares","Calculate total balances","Simplify debts","Recurring expenses","Offline mode"];
    const info2 = ["Cloud sync","Spending totals","Categorize expenses","7+ languages","100+ currencies","Payment integrations","Unlimited expenses","Transaction import"]
    const info3 = ["Currency conversion","Receipt scanning","Itemization","Charts and graphs","Expense search","Save default splits","A totally ad-free experience","Early access to new features"];
  return (
    <div className='w-screen h-screen flex flex-col justify-center items-center gap-10'>
      <h1 className='text-[40px] font-bold'>The whole nine yards</h1>
      <div className='flex gap-70'>
        <div>
        {
            info1.map((e)=>(
                <h3 className='text-xl pb-4'>{e}</h3>
            ))
        }
        </div>
        <div>
        {
            info2.map((e)=>(
                <h3 className='text-xl pb-3'>{e}</h3>
            ))
        }
        </div>
        <div>
        {
            info3.map((e)=>(
                <h3 className='text-xl pb-3'>{e}</h3>
            ))
        }
        </div>
      </div>
      <div className='flex justify-center gap-4 text-xl'>
        <h3>Core feather</h3>
        <h3>Pro feather</h3>
      </div>
    </div>
  )
}

export default Fipage;