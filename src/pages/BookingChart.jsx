import React from 'react';
import {
  BarChart as ReBarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell, LabelList
} from 'recharts';

const colors = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', 'red', 'pink'];

const getPath = (x, y, width, height) => {
  return `M${x},${y + height} 
    C${x + width / 3},${y + height} ${x + width / 2},${y + height / 3}
    ${x + width / 2}, ${y}
    C${x + width / 2},${y + height / 3} ${x + (2 * width) / 3},${y + height} 
    ${x + width}, ${y + height}
    Z`;
};

const TriangleBar = (props) => {
  const { fill, x, y, width, height } = props;
  return <path d={getPath(x, y, width, height)} stroke="none" fill={fill} />;
};

const BookingChart = ({ bookedDoctors }) => {
  if (!bookedDoctors || bookedDoctors.length === 0) {
    return null;
  }
  // Calculate total fee
  // const totalFee = bookedDoctors.reduce((acc, doc) => acc + (Number(doc.fee) || 0), 0);

  const processChartData = (doctors) => {
    return doctors.map((doc) => ({
      name: doc.name || 'Unknown',
      uv: Number(doc.fee) || 0,
    }));
  };

  const data = bookedDoctors.length ? processChartData(bookedDoctors) : [];

  return (
    <div className="w-full h-[400px] mt-10 bg-base-100 pt-5">
      <h2 className="text-2xl font-bold text-center mb-4 text-blue-700">
        {/* Total Fee: {totalFee} Taka */}
      </h2>

      <h2 className="text-xl font-semibold text-center mb-4 text-blue-700">
        {bookedDoctors.map((doc, index) => (
          <span key={doc.id}>
            {/* {doc.name}: {doc.fee} Taka */}
            {doc.fee}
            {index < bookedDoctors.length - 1 && ' | '}
          </span>
        ))}
      </h2>

      <ResponsiveContainer width="95%" height="95%">
        <ReBarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis allowDecimals={false} />
          <Tooltip formatter={(value) => `${value} Taka`} />
          <Bar dataKey="uv" shape={<TriangleBar />}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
            ))}
            <LabelList
              dataKey="uv"
              position="top"
              fill="#000"
              fontSize={12}
              formatter={(value) => `${value} Taka`}
            />
          </Bar>
        </ReBarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BookingChart;
