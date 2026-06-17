import { useForm } from 'react-hook-form';
import { useRef } from 'react';
import { X, Calendar } from 'lucide-react';
import { useSelector } from 'react-redux';
import { useEventDataCreateMutation } from '../../../../../features/event/eventApi';
import { toast } from 'react-toastify';

const EventModal = ({ isOpen, onClose }) => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const dateInputRef = useRef(null);
  const dateRegister = register("date", { required: "Date is required" });
  const { event } = useSelector((state => state?.event));
  const [eventDataCreate, { isLoading }] = useEventDataCreateMutation();

  if (!isOpen) return null;

  const handleFormSubmit = async (data) => {
    const eventInfo = {
      eventDate: data?.date,
      eventDescription: data?.description,
      weather: data?.weather,
      surveyor: data?.surveyor,
    }

    const payload = {
      data: eventInfo,
      projectId: event?.projectId
    }

    const res = await eventDataCreate(payload);

    if (res?.data?.success) {
      toast.success("Event created successfully!");
    } else {
      toast.error(res?.data?.message || "Event created failed!");
    };

    reset();
    onClose();
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 w-full">
      <div className="bg-[#1e293b] w-full max-w-lg rounded-lg shadow-2xl border border-slate-700 overflow-hidden">
        <div className="flex justify-between items-center p-4 border-b border-slate-700">
          <h2 className="text-lg font-semibold text-white">Add New Events</h2>
          <button type="button" onClick={handleClose} className="text-slate-400 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit(handleFormSubmit)} className="p-6 space-y-5">
          <div className="space-y-1">
            <label className="text-sm text-slate-300 font-medium">Event Date</label>
            <div className="relative">
              <input
                {...dateRegister}
                ref={(element) => {
                  dateRegister.ref(element);
                  dateInputRef.current = element;
                }}
                type="date"
                onClick={(e) => e.currentTarget.showPicker?.()}
                className="w-full bg-[#243146] border border-blue-400/30 rounded-md p-2.5 pr-11 text-sm text-white focus:outline-none focus:border-blue-400 transition-colors scheme-dark [&::-webkit-calendar-picker-indicator]:opacity-0"
              />
              <button
                type="button"
                onClick={() => dateInputRef.current?.showPicker?.()}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-200 transition-colors cursor-pointer"
                aria-label="Open event date calendar"
              >
                <Calendar size={18} />
              </button>
            </div>
            {errors.date && <p className="text-red-400 text-xs mt-1">{errors.date.message}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-sm text-slate-300 font-medium">Event Description</label>
            <input
              {...register("description", { required: "Event description is required" })}
              placeholder="Enter Event Description"
              className="w-full bg-[#243146] border border-blue-400/30 rounded-md p-2.5 text-sm text-white focus:outline-none focus:border-blue-400"
            />
            {errors.description && <p className="text-red-400 text-xs mt-1">{errors.description.message}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-sm text-slate-300 font-medium">Weather</label>
            <input
              {...register("weather", { required: "Weather is required" })}
              placeholder="Enter Weather"
              className="w-full bg-[#243146] border border-blue-400/30 rounded-md p-2.5 text-sm text-white focus:outline-none focus:border-blue-400"
            />
            {errors.weather && <p className="text-red-400 text-xs mt-1">{errors.weather.message}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-sm text-slate-300 font-medium">Surveyor</label>
            <input
              {...register("surveyor", { required: "Surveyor name is required" })}
              placeholder="Enter Surveyor Name"
              className="w-full bg-[#243146] border border-blue-400/30 rounded-md p-2.5 text-sm text-white focus:outline-none focus:border-blue-400"
            />
            {errors.surveyor && <p className="text-red-400 text-xs mt-1">{errors.surveyor.message}</p>}
          </div>
          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 bg-[#6b7280] hover:bg-opacity-80 text-white font-medium py-2.5 rounded-md transition-all">
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="bg-blue-200 text-slate-900 py-3 rounded-md font-semibold hover:bg-blue-300 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 w-full sm:w-auto px-10">
              {isLoading && (
                <span className="w-5 h-5 border-2 border-slate-900 border-t-transparent rounded-full animate-spin"></span>
              )}
              {isLoading ? "Add Event..." : "Add Event"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EventModal;
