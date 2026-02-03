'use client'

import { useState } from 'react'

interface DistributorData {
  distributorCompanyName: string
  headquartered: string
  geographicalPresence: string
  productOfferingBusinessSegments: string
  contactPersonDesignation: string
  website: string
  emailAddress: string
  contactNumber: string
}

// Sample Distributor data
const sampleDistributorData: DistributorData[] = [
  {
    distributorCompanyName: 'xx',
    headquartered: 'xx',
    geographicalPresence: 'xx',
    productOfferingBusinessSegments: 'xx',
    contactPersonDesignation: 'xx',
    website: 'xx',
    emailAddress: 'xx',
    contactNumber: 'xx'
  },
  {
    distributorCompanyName: 'xx',
    headquartered: 'xx',
    geographicalPresence: 'xx',
    productOfferingBusinessSegments: 'xx',
    contactPersonDesignation: 'xx',
    website: 'xx',
    emailAddress: 'xx',
    contactNumber: 'xx'
  },
  {
    distributorCompanyName: 'xx',
    headquartered: 'xx',
    geographicalPresence: 'xx',
    productOfferingBusinessSegments: 'xx',
    contactPersonDesignation: 'xx',
    website: 'xx',
    emailAddress: 'xx',
    contactNumber: 'xx'
  },
  {
    distributorCompanyName: 'xx',
    headquartered: 'xx',
    geographicalPresence: 'xx',
    productOfferingBusinessSegments: 'xx',
    contactPersonDesignation: 'xx',
    website: 'xx',
    emailAddress: 'xx',
    contactNumber: 'xx'
  },
  {
    distributorCompanyName: 'xx',
    headquartered: 'xx',
    geographicalPresence: 'xx',
    productOfferingBusinessSegments: 'xx',
    contactPersonDesignation: 'xx',
    website: 'xx',
    emailAddress: 'xx',
    contactNumber: 'xx'
  },
  {
    distributorCompanyName: 'xx',
    headquartered: 'xx',
    geographicalPresence: 'xx',
    productOfferingBusinessSegments: 'xx',
    contactPersonDesignation: 'xx',
    website: 'xx',
    emailAddress: 'xx',
    contactNumber: 'xx'
  },
  {
    distributorCompanyName: 'xx',
    headquartered: 'xx',
    geographicalPresence: 'xx',
    productOfferingBusinessSegments: 'xx',
    contactPersonDesignation: 'xx',
    website: 'xx',
    emailAddress: 'xx',
    contactNumber: 'xx'
  },
  {
    distributorCompanyName: 'xx',
    headquartered: 'xx',
    geographicalPresence: 'xx',
    productOfferingBusinessSegments: 'xx',
    contactPersonDesignation: 'xx',
    website: 'xx',
    emailAddress: 'xx',
    contactNumber: 'xx'
  },
  {
    distributorCompanyName: 'xx',
    headquartered: 'xx',
    geographicalPresence: 'xx',
    productOfferingBusinessSegments: 'xx',
    contactPersonDesignation: 'xx',
    website: 'xx',
    emailAddress: 'xx',
    contactNumber: 'xx'
  }
]

interface CustomerIntelligenceDatabaseProps {
  title?: string
  height?: number
}

export default function CustomerIntelligenceDatabaseWithTabs({ title }: CustomerIntelligenceDatabaseProps) {
  const [activeMainTab, setActiveMainTab] = useState<'customer' | 'distributor'>('customer')

  // Customer Intelligence Table
  const renderCustomerTable = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr className="bg-[#B0E0E6]">
            <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-black">
             Customer Company Name
            </th>
            <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-black">
              Year<br />Established
            </th>
            <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-black">
              Headquarters
            </th>
            <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-black">
              No. of Employees<br />(est.)(if available)
            </th>
            <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-black">
              Revenue/Turnover (if<br />available), (US$ Mn, 2024)
            </th>
            <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-black">
              Key Contact Person
            </th>
          </tr>
        </thead>
        <tbody>
          {[...Array(9)].map((_, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-[#E0F7FA]' : 'bg-white'}>
              <td className="border border-gray-300 px-4 py-3 text-sm text-black">xx</td>
              <td className="border border-gray-300 px-4 py-3 text-sm text-black">xx</td>
              <td className="border border-gray-300 px-4 py-3 text-sm text-black">xx</td>
              <td className="border border-gray-300 px-4 py-3 text-sm text-black">xx</td>
              <td className="border border-gray-300 px-4 py-3 text-sm text-black">xx</td>
              <td className="border border-gray-300 px-4 py-3 text-sm text-black">xx</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  // Distributor Intelligence Table
  const renderDistributorTable = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr className="bg-[#B0E0E6]">
            <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-black">
              Distributor<br />Company Name
            </th>
            <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-black">
              Headquartered
            </th>
            <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-black">
              Geographical<br />Presence
            </th>
            <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-black">
              Product<br />Offering/Business<br />Segments
            </th>
            <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-black">
              Contact Person<br />Designation
            </th>
            <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-black">
              Website
            </th>
            <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-black">
              Email Address
            </th>
            <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-black">
              Contact Number
            </th>
          </tr>
        </thead>
        <tbody>
          {sampleDistributorData.map((distributor, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-[#E0F7FA]' : 'bg-white'}>
              <td className="border border-gray-300 px-4 py-3 text-sm text-black">{distributor.distributorCompanyName}</td>
              <td className="border border-gray-300 px-4 py-3 text-sm text-black">{distributor.headquartered}</td>
              <td className="border border-gray-300 px-4 py-3 text-sm text-black">{distributor.geographicalPresence}</td>
              <td className="border border-gray-300 px-4 py-3 text-sm text-black">{distributor.productOfferingBusinessSegments}</td>
              <td className="border border-gray-300 px-4 py-3 text-sm text-black">{distributor.contactPersonDesignation}</td>
              <td className="border border-gray-300 px-4 py-3 text-sm text-black">{distributor.website}</td>
              <td className="border border-gray-300 px-4 py-3 text-sm text-black">{distributor.emailAddress}</td>
              <td className="border border-gray-300 px-4 py-3 text-sm text-black">{distributor.contactNumber}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  return (
    <div className="w-full">
      <h2 className="text-xl font-bold text-black mb-6">Intelligence Database</h2>

      {/* Tab Navigation */}
      <div className="flex gap-1 border-b-2 border-gray-200 mb-6">
        <button
          onClick={() => setActiveMainTab('customer')}
          className={`px-6 py-3 text-sm font-medium transition-colors border-b-2 ${
            activeMainTab === 'customer'
              ? 'border-blue-500 text-blue-600'
              : 'border-transparent text-gray-600 hover:text-gray-800 hover:border-gray-300'
          }`}
        >
          Customer Intelligence
        </button>
        <button
          onClick={() => setActiveMainTab('distributor')}
          className={`px-6 py-3 text-sm font-medium transition-colors border-b-2 ${
            activeMainTab === 'distributor'
              ? 'border-blue-500 text-blue-600'
              : 'border-transparent text-gray-600 hover:text-gray-800 hover:border-gray-300'
          }`}
        >
          Distributor Intelligence
        </button>
      </div>

      {/* Tab Content */}
      {activeMainTab === 'customer' && (
        <div>
          <h3 className="text-lg font-bold text-black mb-4">Customer Intelligence Database</h3>
          {renderCustomerTable()}
        </div>
      )}

      {activeMainTab === 'distributor' && (
        <div>
          <h3 className="text-lg font-bold text-black mb-4">Distributor Intelligence</h3>
          {renderDistributorTable()}
        </div>
      )}
    </div>
  )
}
